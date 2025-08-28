import {TransactionDto} from "../controllers/dto/transaction.dto";
import {jobRepository} from "./video.service";
import {AppDataSource} from "../data-source";

import {Transaction, TransactionStatus} from "../entities/transaction";
import {  publishTransaction} from "../helpers/rabbitmq.connector";
import {redisGet, redisSet} from "../helpers/redis.helpers";
const TRANSACTION_CACHE_KEY = "all_transactions";


export const transactionRepository = AppDataSource.getRepository(Transaction);

interface UpdateTransactionStatusParams {
    transactionId: string;
    status: TransactionStatus;
}

export const TransactionService = {

    async createTransaction(body: TransactionDto){
        const {jobId, priceCents, buyerEmail} = body;


        const job = await jobRepository.findOne({where: {id: jobId}});
        if(!job){
            throw new Error('Job not found');
        }



        const transaction =  transactionRepository.create({
            job: {id: jobId},
            priceCents,
            buyerEmail,
            status: TransactionStatus.PENDING
        })

        const cachedTransactions = await redisGet(TRANSACTION_CACHE_KEY);
        if (cachedTransactions) {
            const transactions = JSON.parse(cachedTransactions);
            transactions.push(transaction);
            await redisSet(TRANSACTION_CACHE_KEY, JSON.stringify(transactions), 3600);
        }

        await  publishTransaction(transaction)
        return {
            transactionId: transaction.id,
            status: TransactionStatus.PENDING
        }


        //publish to workers for processing payment
    },
    async getTransactions(){
        const cachedTransactions = await redisGet(TRANSACTION_CACHE_KEY);
        if (cachedTransactions) {
            return JSON.parse(cachedTransactions);
        }

        const transactions = await transactionRepository.find();
        await redisSet(TRANSACTION_CACHE_KEY, JSON.stringify(transactions), 3600);
        return transactions;
    },
    async getTransactionStatusById(transactionId:string){
        const cached = await redisGet(`transaction_status_${transactionId}`);
        if(cached){
            return {
                transactionId: transactionId,
                status: cached
            }
        }

        const transaction = await transactionRepository.findOne({where: {id: transactionId}});
        if(!transaction){
            throw new Error('Transaction not found');
        }
        return {
            transactionId: transaction.id,
            status: transaction.status,
        }
    },

    async updateTransactionStatus(body: UpdateTransactionStatusParams){
        const {transactionId, status} = body;
        await transactionRepository.update({ id: transactionId }, { status });
        await redisSet(`transaction_status_${transactionId}`, status, 3600);
    }
}
import { Response as ExpressResponse, Request } from 'express';
import * as Response from '../helpers/response.manager';
import {TransactionDto} from "./dto/transaction.dto";
import * as ResponseManager from "../helpers/response.manager";
import {TransactionService} from "../services";



export const TransactionController ={


    async createTransaction(req:Request, res:ExpressResponse):Promise<void>{
        const body = req.body as TransactionDto

        try{

            const data = await TransactionService.createTransaction(body);

            ResponseManager.success(res, data, 201);

        }catch (err){
            ResponseManager.handleError(res, err);
        }
    },


    async getTansactions(req:Request, res:ExpressResponse){
        try{

            //future consideration: implement pagination
            const transactions = await TransactionService.getTransactions();
            ResponseManager.success(res, transactions, 200);

        }catch (err){
            ResponseManager.handleError(res,err)
        }
    },

    async getTransactionStatusById(req:any, res:ExpressResponse):Promise<void>{
        const {transactionId} = req.params;
        try{
            const data = await TransactionService.getTransactionStatusById(transactionId)
            Response.success(res,data,200)
        }catch (err){
            ResponseManager.handleError(res,err)
        }
    }
}
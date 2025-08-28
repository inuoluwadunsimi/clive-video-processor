import {connectRabbitMQ, consumeTransactions} from '../helpers/rabbitmq.connector';
import {TransactionService} from "../services";
import {TransactionStatus} from "../entities/transaction";

async function startTransactionWorker() {
    await connectRabbitMQ();

    await consumeTransactions(async (transaction) => {
        console.log('🔄 Processing transaction:', transaction);

        // Simulate processing
        const isSold = Math.random() > 0.3;
        const status = isSold ? TransactionStatus.SOLD : TransactionStatus.FAILED

        await TransactionService.updateTransactionStatus({transactionId:transaction.id,status})

        console.log(`✅ Transaction ${transaction.id} updated to ${status}`);
    });
}

startTransactionWorker().catch(console.error);



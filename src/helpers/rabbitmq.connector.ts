import * as  amqp from 'amqplib';
import {config} from "../constants/settings";
import {Transaction} from "../entities/transaction";

 let channel: amqp.Channel | null = null;
let connection: any

/**
 * Connects to RabbitMQ and creates a channel
 */
export const connectRabbitMQ = async () => {
    try {
        connection = await amqp.connect(config.rabbitmq.url || 'amqp://localhost',);
        channel = await connection.createChannel()
        await channel?.assertExchange('transactions', 'direct', { durable: true });
        await channel?.assertQueue('transaction_queue', { durable: true });
        await channel?.bindQueue('transaction_queue', 'transactions', 'sell');


        console.log('✅ Connected to RabbitMQ');
        return channel;
    } catch (error) {
        console.error('❌ RabbitMQ connection failed:', error);
        throw error;
    }
};

/**
 * Publishes a message to a workers
 * @param queue Queue name
 * @param message Object to send
 */
export const publishTransaction = async (transaction: Transaction) => {
    if (!channel) throw new Error('RabbitMQ channel not initialized');

    // Extract only necessary fields
    const message = {
        transactionId: transaction.id,
        jobId: transaction.job.id,
        price: transaction.priceCents,
        buyerInfo: transaction.buyerEmail,
        status: transaction.status
    };

    channel.publish('transactions', 'sell', Buffer.from(JSON.stringify(message)), {
        persistent: true // ensures message survives broker restart
    });

    console.log(`📤 Published transaction message:`, message);
};

/**
 * Consumes messages from a workers
 * @param queue Queue name
 * @param callback Function to process message
 */
export const consumeTransactions = async (
    callback: (msg: any) => Promise<void> | void
) => {
    if (!channel) throw new Error('RabbitMQ channel not initialized');

    await channel.assertQueue('transaction_queue', { durable: true });

    channel.consume('transaction_queue', async (msg) => {
        if (msg) {
            try {
                const content = JSON.parse(msg.content.toString());
                console.log(`📥 Received transaction message:`, content);
                await callback(content);
                channel!.ack(msg);
            } catch (err) {
                console.error('❌ Error processing message:', err);
                channel!.nack(msg, false, true); // requeue the message
            }
        }
    });

    console.log('✅ Transaction consumer started, listening for messages...');
};

/**
 * Closes RabbitMQ connection (use in graceful shutdown)
 */
export const closeRabbitMQ = async () => {
    try {
        await channel?.close();
        await connection?.close();
        console.log('✅ RabbitMQ connection closed');
    } catch (error) {
        console.error('❌ Error closing RabbitMQ connection:', error);
    }
};

/* istanbul ignore file */
import errorHandler from 'errorhandler';
import app from '../app';
import { AppDataSource } from '../data-source';
import { connectRedis } from '../helpers/redis.connector';
import { connectRabbitMQ } from '../helpers/rabbitmq.connector';

app.use(errorHandler());

const startServer = async () => {
    try {
        // Connect to PostgreSQL using TypeORM
        await AppDataSource.initialize();
        console.log('✅ PostgreSQL connected via TypeORM');

        // Connect to Redis
        await connectRedis();

        // Connect to RabbitMQ
        await connectRabbitMQ();

        const port = process.env.APP_PORT || 8000;
        const server = app.listen(port, () => {
            console.log(`🚀 Server running on port ${port}`);
        });

        // Nodemon restart hook
        process.once('SIGUSR2', () => {
            server.close(() => process.kill(process.pid, 'SIGUSR2'));
        });

        // Graceful shutdown for production
        const shutdown = () => {
            console.log('Shutting down gracefully...');
            server.close(() => process.exit(0));
        };
        process.on('SIGINT', shutdown);
        process.on('SIGTERM', shutdown);

    } catch (err) {
        console.error('❌ Failed to start server:', err);
        process.exit(1);
    }
};

startServer();

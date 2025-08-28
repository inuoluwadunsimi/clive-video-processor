// This is where i set config for mongodb etc

import * as dotenv from 'dotenv'

dotenv.config();



export const config = {
    jwtPrivateKey: <string>process.env.JWT_PRIVATE_KEY,
    postgres:{
        host:<string>process.env.DB_HOST,
        port:Number(process.env.DB_PORT),
        username:<string>process.env.DB_USER,
        password:<string>process.env.DB_PASSWORD,
        database:<string>process.env.DB_NAME
    },

    google: {
        clientID: <string>process.env.GOOGLE_CLIENT_ID
    },
    redis: {
        host:<string>process.env.REDIS_HOST || 'localhost',
        port:Number(process.env.REDIS_PORT) || 6379,
        password:<string>process.env.REDIS_PASSWORD || ''
    },
    rabbitmq:{
        url: process.env.RABBITMQ_URL
    }
};

import {Queue} from "bullmq";
import { redisClient } from '../helpers/redis.connector';
import Redis from 'ioredis'


const  redis = new Redis({
    host: 'localhost',
    port: 6379,

})

const videoQueue = new Queue("video-processing", {
   connection: redis
});

export default videoQueue;

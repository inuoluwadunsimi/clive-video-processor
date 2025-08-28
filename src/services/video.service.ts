import {redisGet,redisSet} from "../helpers/redis.helpers";
import {VideoDto} from "../controllers/dto/video.dto";
import {AppDataSource} from "../data-source";
import {Video} from "../entities/video";
import {Job, JobStatus} from "../entities/jobs";
import {Queue} from "bullmq";
import {redisClient} from "../helpers/redis.connector";
import Redis from 'ioredis'
import videoQueue from "../queues/video.queue";

const VIDEO_CACHE_KEY = "all_videos";


export const videoRepository =  AppDataSource.getRepository(Video)
export const jobRepository =  AppDataSource.getRepository(Job)



export const VideoService = {


    async createVideo(body: VideoDto){

        const {videoUrl, userId} = body;

        const video =  videoRepository.create({videoUrl, user: {id: userId}})
        await videoRepository.save(video)
        const job =  jobRepository.create({
            video: {id: video.id},
        })
        await jobRepository.save(job)



        await videoQueue.add('process-video', {jobId:job.id,videoUrl})

        const cachedVideos = await redisGet(VIDEO_CACHE_KEY);
        if (cachedVideos) {
            const videos = JSON.parse(cachedVideos);
            videos.push(video);
            await redisSet(VIDEO_CACHE_KEY, JSON.stringify(videos), 3600);
        }

        return{
            jobId: job.id,
            videoId: video.id,
            status: job.status
        }



    },
    async getVideos(){
        const cachedVideos = await redisGet(VIDEO_CACHE_KEY);
        if (cachedVideos) {
            return   JSON.parse(cachedVideos);

        }

        const videos = await videoRepository.find();
        await redisSet(VIDEO_CACHE_KEY, JSON.stringify(videos), 3600);
        return videos;
    },


    async getVideoStatusById(jobId: string){


        const cached = await  redisGet(`job:${jobId}`)
        if(cached){
            return cached
        }
        const job = await jobRepository.findOne({where: {id: jobId}})
        if(!job){
            throw new Error('Job not found')
        }
        await redisSet(`job:${jobId}:status`, job.status, 3600)
        return job.status    }

}
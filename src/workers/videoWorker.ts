import {Job, JobStatus} from "../entities/jobs";
import  Redis from "ioredis"
import { jobRepository} from "../services";
import { Worker } from "bullmq";
import {redisSet} from "../helpers/redis.helpers";



const videoWorker = new Worker("video-processing", async (job) => {
    const { jobId , videoUrl} = job.data;

    await jobRepository.update({ id: jobId }, { status: JobStatus.IN_PROGRESS });
    await redisSet(`job_status_${jobId}`, JobStatus.IN_PROGRESS, 3600);

    try{
        // Simulate video processing
        await new Promise((res)=> setTimeout(res, 2000))
        //dummy thumbnail url
        const thumbnailUrl = `https://example.com/thumbnails/${jobId}.jpg`;
        await jobRepository.update({ id: jobId }, { status: JobStatus.COMPLETED, resultThumbnailUrl: thumbnailUrl });
        await redisSet(`job_status_${jobId}`, JobStatus.COMPLETED, 3600);
    }catch (e) {

    }


    }
)
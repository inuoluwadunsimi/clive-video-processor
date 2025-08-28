import {Request, Response as ExpressResponse} from "express";

import {VideoService} from "../services";
import {VideoDto} from "./dto/video.dto";
import * as ResponseManager from "../helpers/response.manager";

export const VideoController ={


    async createVideo(req:Request, res:ExpressResponse):Promise<void>{
        const body = req.body as VideoDto

        try{
            const data = await VideoService.createVideo(body);

            ResponseManager.success(res, data, 201);

        }catch (error){
            console.error(error);
            ResponseManager.handleError(res, error);
        }
    },


    async getVideos(req:any, res:ExpressResponse){
        try{

            //future consideration: implement pagination
            const vidoes = await VideoService.getVideos();
            ResponseManager.success(res, vidoes, 200);

        }catch (err){
            ResponseManager.handleError(res,err)
        }
    },

    async getVideoStatusByJobId(req:any, res:ExpressResponse):Promise<void>{

        const {jobId} = req.params;
        try {

            const data = await VideoService.getVideoStatusById(jobId);
            ResponseManager.success(res, data, 200);
        }catch (err){
            ResponseManager.handleError(res, err);
        }


    }
}
import {IsString, IsUrl} from "class-validator";


export class VideoDto{

    @IsString()
    userId: string;



    @IsString()
    @IsUrl()
    videoUrl: string;
}
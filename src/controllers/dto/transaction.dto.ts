import {IsEmail, IsNumber, IsString, IsUrl} from "class-validator";


export class TransactionDto{


    @IsString()
    jobId: string;

    @IsNumber()
    priceCents: number;


    @IsString()
    @IsEmail()
    buyerEmail: string;

}
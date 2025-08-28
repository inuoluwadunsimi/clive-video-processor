import {Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, OneToMany, UpdateDateColumn} from "typeorm"
import {User} from "./user";
import {Job} from "./jobs";


@Entity()
export class Video{

        @PrimaryGeneratedColumn()
        id: string

        @Column()
        videoUrl: string

        @ManyToOne(() => User, user => user.videos, )
        user: User





    //job relation
        @OneToMany(() => Job, job => job.video)
        jobs: Job[];


    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date
}
import {Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, OneToMany, UpdateDateColumn} from "typeorm"
import {Video} from "./video";


@Entity()
export class User{

    @PrimaryGeneratedColumn()
    id: string

    @Column({ unique: true })
    email: string

    @Column()
    name: string


    @CreateDateColumn()
    createdAt: Date



    @UpdateDateColumn()
    updatedAt: Date
    //video relation

    @OneToMany(() => Video, video => video.user)
    videos: Video[];
}
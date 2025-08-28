import {
    Column,
    Entity,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
    ManyToOne,
} from "typeorm"
import {Video} from "./video";


import { Transaction} from "./transaction";

// export type JobStatus = 'pending' | 'in_progress' | 'completed' | 'failed';


export  enum  JobStatus {
    PENDING = 'pending',
    IN_PROGRESS = 'in_progress',
    COMPLETED = 'completed',
    FAILED = 'failed',
    QUEUED = 'queued'
}


@Entity()
export class Job{
    @PrimaryGeneratedColumn()
    id: string

    @ManyToOne(() => Video, video => video.jobs, { onDelete: 'CASCADE' })
    video: Video;


    @Column({ type: 'enum', enum: JobStatus, default: JobStatus.QUEUED})
    status: JobStatus


    @Column({nullable: true})
    resultThumbnailUrl: string

    @Column({nullable: true})
    error: string


    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @OneToMany(() => Transaction, (txn) => txn.job)
    transactions: Transaction[];

    // reference transactions
}
import {Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne} from "typeorm"
import {Job} from "./jobs";


export enum  TransactionStatus {
    PENDING = 'pending',
    SOLD = 'sold',
    FAILED = 'failed'
}

@Entity()
export class Transaction{


    @PrimaryGeneratedColumn()
    id: string

    @ManyToOne(() => Job, job => job.transactions, { onDelete: 'CASCADE' })
    job: Job;

    @Column()
    priceCents: number

    @Column()
    buyerEmail: string

    @Column({ type: 'enum', enum: TransactionStatus, default: TransactionStatus.PENDING })
    status: TransactionStatus


    @Column({nullable: true})
    error: string



    @CreateDateColumn({default: () => 'CURRENT_TIMESTAMP'})
    createdAt: Date



    @UpdateDateColumn()
    updatedAt: Date


}
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import {config} from "./constants/settings";
import {Video} from "./entities/video";
import {Transaction} from "./entities/transaction";
import {Job} from "./entities/jobs";
import {User} from "./entities/user";


export const AppDataSource = new DataSource({
    type: 'postgres',
    host: config.postgres.host|| 'localhost',
    port: config.postgres.port|| 5432,
    username: config.postgres.username || 'user',
    password: config.postgres.password || 'pass',
    database: config.postgres.database|| 'appdb',
    synchronize: true, // For dev only
    logging: true,
    entities: [Video,Transaction,Job,User],
    subscribers:[],
    migrations: [],
});

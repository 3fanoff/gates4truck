import { entities } from "../entities";

export default () => {
    return {
        database: (() => {
            console.log(process.env.LC_TIME, process.env.DB_NAME)
            return {
            type: 'postgres',
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            database: process.env.DB_NAME,
            username: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            synchronize: true,
            entities,
            retryAttempts: 10,
        }})(),
    };
};
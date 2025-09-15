import { PrimaryGeneratedColumn } from 'typeorm';

export abstract class AbstractBaseEntity {
    @PrimaryGeneratedColumn('increment')
    id: number;
}

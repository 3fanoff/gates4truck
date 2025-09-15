import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TruckEntity } from './entities/truck.entity';
import { Repository } from 'typeorm';
import { AbstractBaseEntityService } from './abstract.base.entity.service';

@Injectable()
export class TruckService extends AbstractBaseEntityService<TruckEntity> {
    constructor(
        @InjectRepository(TruckEntity)
        private readonly truckRepository: Repository<TruckEntity>,
    ) {
        super(truckRepository);
    }

    entityName = 'Truck';
}

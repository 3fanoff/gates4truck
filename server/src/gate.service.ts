import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, FindOneOptions, Repository } from 'typeorm';
import { GateEntity } from './entities/gate.entity';
import { isNil } from '@nestjs/common/utils/shared.utils';
import { AbstractBaseEntityService } from './abstract.base.entity.service';
import { SlotEntity } from "./entities/slot.entity";

@Injectable()
export class GateService extends AbstractBaseEntityService<GateEntity> {
    constructor(
        @InjectRepository(GateEntity)
        private gateRepository: Repository<GateEntity>,
    ) {
        super(gateRepository);
    }

    entityName = 'Gate';

    async findSlotsForGate(gateID: number, date: Date | null): Promise<SlotEntity[] | null>
    async findSlotsForGate(gateID: number, dates: [Date, Date]): Promise<SlotEntity[] | null>
    async findSlotsForGate(gateID: number, dates: Date | [Date, Date] | null): Promise<SlotEntity[] | null> {
        const findOptions: FindOneOptions<GateEntity> = { select: { slot: true }, relations: { slot: true } };
        if (isNil(dates)) {
            findOptions.where = { id: gateID };
        } else if (Array.isArray(dates)) {
            findOptions.where = { id: gateID, slot: { date: Between(...dates) } };
        } else {
            findOptions.where = { id: gateID, slot: { date: dates } };
        }

        const gateWithSlots = await this.gateRepository.findOne(findOptions);
        if (gateWithSlots) {
            return gateWithSlots.slot;
        }
        return null;
    }
}

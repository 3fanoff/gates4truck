import { ConflictException, Injectable } from '@nestjs/common';
import { TruckEntity } from './entities/truck.entity';
import { GateEntity } from './entities/gate.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { SlotEntity } from './entities/slot.entity';
import { Between, Repository } from 'typeorm';
import { isNil } from "@nestjs/common/utils/shared.utils";
import { SettingsService } from "./modules/settings/settings.service";
import { timeFromString } from "./utils/time.util";

export class SlotException extends ConflictException {
}

@Injectable()
export class SlotService {
    constructor(
        @InjectRepository(SlotEntity) private readonly slotRepository: Repository<SlotEntity>,
        private readonly settingsService: SettingsService
    ) {}

    async create(number: number, date: Date, truck: TruckEntity, gate: GateEntity) {
        console.log(date, date.toLocaleDateString('ru-RU', { hour: '2-digit', minute: '2-digit' }));

        if (!number || number > await this.getNumberOfSlots()) {
            throw new SlotException(`number for slot '${number}' is out of available range`);
        }
        if (await this.slotRepository.exists({ where: { number, date } })) {
            throw new ConflictException(`slot with number ${number} already in use`);
        }

        const slot = this.slotRepository.create({
            number,
            truck,
            gate,
            date,
        });
        return this.slotRepository.save(slot);
    }

    async delete(id: number) {
        const deletedResult = await this.slotRepository.delete({ id });
        if (isNil(deletedResult.affected)) return false;
        return deletedResult.affected > 0;
    }

    async findSlotsForDates(date: Date): Promise<SlotEntity[] | null>
    async findSlotsForDates(dates: [Date, Date]): Promise<SlotEntity[] | null>
    async findSlotsForDates(dates: Date | [Date, Date]): Promise<SlotEntity[] | null> {
        if (Array.isArray(dates)) {
            return this.slotRepository.find({ where: { date: Between(...dates) } })
        }
        return this.slotRepository.find({ where: { date: dates } });
    }

    async getNumberOfSlots() {
        const slotSize = await this.settingsService.get<number>('slot.size', 60);
        const timeInterval = await this.settingsService.get<string>('day.time.interval', '09:00-21:00');

        const intervalArray = timeInterval.match(/\d{2}:\d{2}/g);
        if (isNil(intervalArray) || intervalArray.length < 2) {
            throw new SlotException(`invalid day time interval`);
        }
        const startTime = timeFromString(intervalArray[0]);
        const endTime = timeFromString(intervalArray[1]);
        const totalTime = (endTime.getTime() - startTime.getTime())/1000/60;

        return Math.ceil(totalTime / slotSize);
    }

    async getTimeForSlot(slotNumber: number) {

    }
}

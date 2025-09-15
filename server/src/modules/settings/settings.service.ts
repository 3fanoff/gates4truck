import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from "@nestjs/typeorm";
import { SettingsEntity } from "../../entities/settings.entity";
import { Repository } from "typeorm";
import { isNil } from "@nestjs/common/utils/shared.utils";

@Injectable()
export class SettingsService {
    constructor(
        @InjectRepository(SettingsEntity) private readonly settingsRepository: Repository<SettingsEntity>
    ) {
    }

    /**
     * TODO: cache for pairs key&value
     */
    async get<T>(key: string, defaultValue?: T): Promise<T> {
        const setting = await this.settingsRepository.findOneBy({ key });
        console.log(setting, setting?.createdOn.toLocaleDateString('ru-RU', { hour: '2-digit', minute: '2-digit' }));
        if (setting) {
            return setting.value as T;
        }
        if (isNil(defaultValue)) {
            throw new NotFoundException(`setting with key ${key} not found`);
        }

        return defaultValue as T;

    }

    async all() {
        return this.settingsRepository.find();
    }
}

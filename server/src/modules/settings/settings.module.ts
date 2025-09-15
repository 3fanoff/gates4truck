import { Module } from '@nestjs/common';
import { SettingsController } from './settings.controller';
import { SettingsService } from './settings.service';
import { TypeOrmModule } from "@nestjs/typeorm";
import { SettingsEntity } from "../../entities/settings.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([SettingsEntity])
    ],
    controllers: [SettingsController],
    providers: [SettingsService],
    exports: [SettingsService],
})
export class SettingsModule {
}

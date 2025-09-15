import { Controller, Get, Param } from '@nestjs/common';
import { SettingsService } from "./settings.service";

@Controller('settings')
export class SettingsController {
    constructor(private readonly settingsService: SettingsService) {
    }

    @Get('/all')
    getList() {
        return this.settingsService.all();
    }

    @Get(':key')
    getValue(@Param('key') key: string) {
        return this.settingsService.get(key);
    }
}

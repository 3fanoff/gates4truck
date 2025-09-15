import { Controller, Get } from '@nestjs/common';
import { TruckService } from './truck.service';

@Controller()
export class AppController {
    constructor(private readonly appService: TruckService) {}

    @Get()
    getHello(): string {
        return '';
    }
}

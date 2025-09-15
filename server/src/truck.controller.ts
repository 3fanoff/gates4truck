import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { TruckService } from './truck.service';
import { TruckDto, UpdateTruckDto } from './dtos/truck.dto';
import { LoggerPipe } from "./pipes/logger.pipe";

@Controller('trucks')
export class TruckController {
    constructor(private readonly truckService: TruckService) {}

    @Get()
    getList() {
        return this.truckService.getList();
    }

    @Post('add')
    create(@Body(LoggerPipe) truckDto: TruckDto) {
        console.log('add truckDto:', truckDto);
        return this.truckService.create(truckDto);
    }

    @Put(':id')
    edit(@Param('id', ParseIntPipe) id: number, @Body() truckDto: UpdateTruckDto) {
        return this.truckService.update(id, truckDto);
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) id: number) {
        return this.truckService.findById(id);
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.truckService.delete(id);
    }
}

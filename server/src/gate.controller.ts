import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseFilters } from '@nestjs/common';
import { GateService } from './gate.service';
import { GateDto, UpdateGateDto } from './dtos/gate.dto';

@Controller('gates')
@UseFilters()
export class GateController {
    constructor(private readonly gateService: GateService) {}

    @Get()
    getList() {
        return this.gateService.getList();
    }

    @Post('add')
    create(@Body() gateDto: GateDto) {
        return this.gateService.create(gateDto);
    }

    @Put(':id')
    edit(@Param('id', ParseIntPipe) id: number, @Body() gateDto: UpdateGateDto) {
        return this.gateService.update(id, gateDto);
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) id: number) {
        return this.gateService.findById(id);
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.gateService.delete(id);
    }
}

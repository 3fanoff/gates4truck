import { Body, Controller, Delete, Get, Param, ParseArrayPipe, ParseDatePipe, ParseIntPipe, Post, Query, Res } from "@nestjs/common";
import type { Response } from 'express';
import { SlotDto, UpdateSlotDto } from "./dtos/slot.dto";
import { TruckService } from "./truck.service";
import { GateService } from "./gate.service";
import { SlotService } from "./slot.service";

@Controller('/calendar')
export class SlotController {

    constructor(
        private readonly truckService: TruckService,
        private readonly gateService: GateService,
        private readonly slotService: SlotService
    ) {
    }

    @Post('/create/slot')
    async createSlot(@Body() slotDto: SlotDto) {
        const truck = await this.truckService.findById(slotDto.truck_id);
        const gate = await this.gateService.findById(slotDto.gate_id);

        return this.slotService.create(slotDto.number, slotDto.date, truck, gate);
    }

    @Delete('/delete/slot/:id')
    async deleteSlot(@Param('id', ParseIntPipe) id: number, @Res({ passthrough: true }) res: Response) {
        const wasDeleted = await this.slotService.delete(id);
        return {
            statusCode: res.statusCode,
            success: wasDeleted,
        };
    }

    @Get('/gate/:gateID/slots/')
    async findSlotsForGate(
        @Param('gateID', ParseIntPipe) id: number,
        @Query('date', new ParseDatePipe({ optional: true })) date: Date,
        @Query('dateTo', new ParseDatePipe({ optional: true })) dateTo: Date) {
        if (date && dateTo) {
            return this.gateService.findSlotsForGate(id, [date, dateTo]);
        }
        return this.gateService.findSlotsForGate(id, date || null);
    }

    @Get('/slots')
    async findSlotsForDates(
        @Query('date', new ParseDatePipe()) date: Date,
        @Query('dateTo', new ParseDatePipe({ optional: true })) dateTo: Date) {
        if (date && dateTo) {
            return this.slotService.findSlotsForDates([date, dateTo]);
        }
        return this.slotService.findSlotsForDates(date);
    }

    async editSlot(@Param('id', ParseIntPipe) id: number, @Body() slotDto: UpdateSlotDto) {

    }
}
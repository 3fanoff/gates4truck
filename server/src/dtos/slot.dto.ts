import { IsDate, IsDefined, IsNotEmpty, IsNumber } from "class-validator";
import { PartialType } from "@nestjs/mapped-types";

export class SlotDto {
    @IsNumber()
    @IsDefined()
    number: number

    @IsDate()
    @IsDefined()
    date: Date

    @IsNumber()
    @IsDefined()
    gate_id: number

    @IsNumber()
    @IsDefined()
    truck_id: number
}

export class UpdateSlotDto extends PartialType(SlotDto) {}
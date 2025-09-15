import { PartialType } from '@nestjs/mapped-types';
import { IsNotEmpty, IsNumber, IsString, MaxLength } from 'class-validator';

export class GateDto {
    @IsString()
    @MaxLength(64)
    name: string;

    @IsNumber()
    @IsNotEmpty()
    number: number;
}

export class UpdateGateDto extends PartialType(GateDto) {}

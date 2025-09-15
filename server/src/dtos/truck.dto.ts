import { PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength, MinLength, ValidateIf } from 'class-validator';

export class TruckDto {
    @IsString()
    @MaxLength(16)
    @IsNotEmpty()
    carNumber: string;

    @IsString()
    @MaxLength(32)
    @MinLength(2)
    @IsOptional()
    carVendor: string;

    @IsBoolean()
    @IsOptional()
    isActive: boolean;

    @IsNumber()
    @IsOptional()
    weight: number;
}

export class UpdateTruckDto extends PartialType(TruckDto) {
    @ValidateIf((o: TruckDto) => o.carNumber !== undefined)
    @IsString()
    @MaxLength(16)
    @IsNotEmpty()
    carNumber: string;
}

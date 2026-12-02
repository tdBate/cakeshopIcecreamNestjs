import { IsBoolean, IsDecimal, IsEnum, IsInt, IsNumber, IsPositive, IsString, MinLength } from "class-validator";
import { IcecreamType } from "../../generated/prisma/enums.js";

export class CreateIcecreamDto {
    @IsString()
    @MinLength(3)
    name: string;

    @IsInt()
    @IsPositive()
    price: number;

    @IsNumber()
    @IsPositive()
    gyumolcstartalom: number;

    @IsEnum(IcecreamType)
    fajta: IcecreamType;

    @IsBoolean()
    lactoseFree: boolean;
}

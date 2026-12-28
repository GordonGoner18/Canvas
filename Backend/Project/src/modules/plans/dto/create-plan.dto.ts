import { IsDate, IsDefined, IsObject, IsString, MaxLength, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

class PlanValueDto{
    @IsString()
    @MaxLength(200)
    title: string;
    @IsString()
    @MaxLength(200)
    text: string;
}
export class CreatePlanDto{
    @Type(()=> Date)
    @IsDate()
    until: Date;
    @IsDefined()
    @IsObject()
    @ValidateNested()
    @Type(() => PlanValueDto)
    value: PlanValueDto;
}

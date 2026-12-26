import { IsDate, IsDefined, IsObject, IsString, Matches, MaxLength, ValidateNested } from "class-validator";
import { foremail } from "../../../common/regular-expression/regular-expression.js";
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

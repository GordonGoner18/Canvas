import { IsBoolean, IsDate, IsString, Matches } from "class-validator";
import { foremail } from "../../ regular-expression/ regular-expression.js";

export class CreateNoteDto{
    @IsString()
    @Matches(foremail, {message: 'invalid email'})
    email: string;   
    @IsString()
    title: string
    @IsString()
    text: string
}

export class CreatePlanDto{
    @IsString()
    @Matches(foremail, {message: 'invalid email'})
    email: string;   
    @IsString()
    title: string
    @IsString()
    text: string
    @IsDate()
    until: Date;
    @IsDate()
    checkdate: Date;
    @IsBoolean()
    checked: boolean;
}
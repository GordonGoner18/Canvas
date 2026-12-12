import {IsString, Matches } from "class-validator";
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

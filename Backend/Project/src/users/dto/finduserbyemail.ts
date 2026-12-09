import { IsString, Matches } from "class-validator";
import { foremail } from "../../ regular-expression/ regular-expression.js";

export class EmailDto{
    @IsString()
    @Matches(foremail, {message: 'invalid email'})
    email: string;
    @IsString()
    purpose: string;
}



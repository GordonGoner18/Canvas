import { IsString, Matches, MaxLength, MinLength } from "class-validator";
import { foremail, forpassword } from "../../../common/regular-expression/regular-expression.js";

export class LoginDto{
    @IsString()
    @MinLength(8, {message: 'min length 8 symbols'})
    @MaxLength(20, {message: 'max length 20 symbols'})
    @Matches(forpassword, {message: 'Пароль должен содержать хотя бы одну букву и одну цифру'})
    password: string;
    @IsString()
    @Matches(foremail, {message: 'invalid email'})
    email: string;
}

export class PasswordDto{
    @IsString()
    @MinLength(8, {message: 'min length 8 symbols'})
    @MaxLength(20, {message: 'max length 20 symbols'})
    @Matches(forpassword, {message: 'Пароль должен содержать хотя бы одну букву и одну цифру'})
    password: string;
}

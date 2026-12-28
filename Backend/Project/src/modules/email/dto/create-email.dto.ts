import { IsString, Matches, MaxLength, MinLength } from "class-validator";
import { foremail } from "../../../common/regular-expression/regular-expression.js";

export class EmailDto {
    @IsString()
    @Matches(foremail, {message: 'invalid email'})
    email: string;
}

export class SendMessageDto{
    @IsString()
    @Matches(foremail, {message: 'invalid email'})
    email: string;
    @IsString()
    massege: string;
    @IsString()
    header: string;
}

export class CheckCodeDtoForReg {
    @IsString()
    @Matches(foremail, {message: 'invalid email'})
    email: string;
    @IsString()
    @MaxLength(6, {message: 'длинна кода должна быть 6 символов'})
    @MinLength(6, {message: 'длинна кода должна быть 6 символов'})
    code: string;
    @IsString()
    @MinLength(8, {message: 'min length 8 symbols'})
    @MaxLength(20, {message: 'max length 20 symbols'})
    @Matches(/^(?=.*[A-Za-zА-Яа-я])(?=.*\d)\S{8,20}$/, {message: 'Пароль должен содержать хотя бы одну букву и одну цифру'})
    password: string;
    @IsString()
    @MinLength(2, {message: 'минимальная длинна имени 2 символов'})
    @MaxLength(20, {message: 'максимальная длинна имени 20 символов'})
    name: string;
}

export class CodeDto{
    @MaxLength(6, {message: 'длинна кода должна быть 6 символов'})
    @MinLength(6, {message: 'длинна кода должна быть 6 символов'})
    code: string;
}

export class EmailCodeDto{
    @IsString()
    @Matches(foremail, {message: 'invalid email'})
    email: string;
    @MaxLength(6, {message: 'длинна кода должна быть 6 символов'})
    @MinLength(6, {message: 'длинна кода должна быть 6 символов'})
    code: string;
}
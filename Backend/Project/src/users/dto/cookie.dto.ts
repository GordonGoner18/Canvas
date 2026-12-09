import { IsArray } from "class-validator";

export class DelAllSessionDto{
    @IsArray()
    token: string[];
}
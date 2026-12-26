import {IsString } from "class-validator";

export class CreateNoteDto{
    @IsString()
    name: string
    @IsString()
    title: string
    @IsString()
    text: string
}

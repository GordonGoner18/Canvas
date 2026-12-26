import { Body, Controller, Delete, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { NotesService } from './service/notes.service.js';
import { AuthGuard } from '../../common/guards/auth.guard.js';
import { CreateNoteDto } from './dto/create-note.dto.js';
import type { Request } from 'express';
import { SESSION_COOKIE_NAME } from '../../common/const/consts.js';
import { UpdateNoteDto } from './dto/update-note.dto.js';

@Controller('api/notes')
export class NotesController {
  constructor(private readonly NotesService: NotesService) {}

  @UseGuards(AuthGuard)
  @Post('createnote')
  async CreateNote(@Body() body: CreateNoteDto, @Req() req: Request){
    const token = req.cookies[SESSION_COOKIE_NAME]
    const newcreatenode = await this.NotesService.CreateNote(body, token)
    return newcreatenode
  }
  
  @UseGuards(AuthGuard)
  @Patch('edite')
  async EdeteNote(@Body() body: UpdateNoteDto, @Req() req: Request){
    const token = req.cookies[SESSION_COOKIE_NAME]
    const updated = await this.NotesService.EditeNote(body, token)
    return updated
  }
  
  @UseGuards(AuthGuard)
  @Delete('delete')
  async DeleteNote(@Body() body: {id: number}, @Req() req: Request){
    const token = req.cookies[SESSION_COOKIE_NAME]
    return await this.NotesService.DeleteNote(body.id, token)
  }

}

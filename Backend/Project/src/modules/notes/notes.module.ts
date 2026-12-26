import { Module } from '@nestjs/common';
import { NotesService } from './service/notes.service.js';
import { NotesController } from './notes.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotesEntity } from './entities/note.entity.js';
import { Users } from '../users/entities/user.entity.js';
import { AuthSessionEntity } from '../users/entities/authsession.entity.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([NotesEntity,Users,AuthSessionEntity]),UsersModule],
  controllers: [NotesController],
  providers: [NotesService],
})
export class NotesModule {}

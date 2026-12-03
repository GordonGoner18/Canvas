import { forwardRef, Module } from '@nestjs/common';
import { RegEmailService } from './regemail.service.js';
import { EmailController } from './email.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmailEntetyForReg } from './entities/email.entity.js';
import { Users } from '../users/entities/user.entity.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([EmailEntetyForReg, Users]),forwardRef(() => UsersModule)],
  controllers: [EmailController],
  providers: [RegEmailService],
  exports: [RegEmailService],
})
export class EmailModule {}

import { forwardRef, Module } from '@nestjs/common';
import { RegEmailService } from './service/regemail.service.js';
import { EmailEditeService } from './service/switchtosteauth.service.js';
import { EmailController } from './controllers/email.reg.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { codeEntitySwithTwoStepAuth, EmailEntetyForReg } from './entities/codes.entity.js';
import { Users } from '../users/entities/user.entity.js';
import { UsersModule } from '../users/users.module.js';
import { EditeSessionEntety } from './entities/editesession.entity.js';
import { AuthSessionEntity } from '../users/entities/authsession.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([EmailEntetyForReg,Users,EditeSessionEntety,codeEntitySwithTwoStepAuth,AuthSessionEntity]),forwardRef(() => UsersModule)],
  controllers: [EmailController],
  providers: [RegEmailService, EmailEditeService],
  exports: [RegEmailService, EmailEditeService],
})
export class EmailModule {}

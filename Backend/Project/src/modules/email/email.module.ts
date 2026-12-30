import { Module } from '@nestjs/common';
import { EditPasswordCodeController } from './controllers/email.editepassword.controller.js';
import { EditePasswordService } from './service/editepassword.service.js';
import { RegEmailService } from './service/regemail.service.js';
import { SwithTwoStepAuthService } from './service/switchtwosteauth.service.js';
import { EmailController } from './controllers/email.reg.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { codeEntityEditePassword, codeEntityTwoStepAuth, codeEntitySwithTwoStepAuth, EmailEntetyForReg } from './entities/codes.entity.js';
import { Users } from '../users/entities/user.entity.js';
import { UsersModule } from '../users/users.module.js';
import { EditeSessionEntety } from './entities/editesession.entity.js';
import { AuthSessionEntity } from '../users/entities/authsession.entity.js';

import { TwoStepAuthService } from './service/twostepauth.service.js';
import { TwoStepAuthController } from './controllers/email.twostepauth.controller.js';
import { SwitchTwoStepAuthController } from './controllers/email.switchtwostepauth.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      EmailEntetyForReg,
      Users,
      EditeSessionEntety,
      codeEntitySwithTwoStepAuth,
      codeEntityTwoStepAuth,
      codeEntityEditePassword,
      AuthSessionEntity,
    ]),
    UsersModule,
  ],
  controllers: [EmailController, TwoStepAuthController, SwitchTwoStepAuthController, EditPasswordCodeController],
  providers: [RegEmailService, SwithTwoStepAuthService, TwoStepAuthService, EditePasswordService],
  exports: [RegEmailService, SwithTwoStepAuthService, TwoStepAuthService],
})
export class EmailModule {}

import { CheckEmailService } from './service/check-email.service.js';
import { EditeEmailService } from './service/editeeamil.service.js';
import { Module } from '@nestjs/common';
import { EditePasswordService } from './service/editepassword.service.js';
import { RegEmailService } from './service/regemail.service.js';
import { SwithTwoStepAuthService } from './service/switchtwosteauth.service.js';
import { EmailController } from './controllers/email.reg.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { codeEntityEditeEmail, codeEntityEditePassword, codeEntityTwoStepAuth, codeEntitySwithTwoStepAuth, EmailEntetyForReg, codeEntityCheckEmail } from './entities/codes.entity.js';
import { Users } from '../users/entities/user.entity.js';
import { UsersModule } from '../users/users.module.js';
import { AuthSessionEntity } from '../users/entities/authsession.entity.js';
import { TwoStepAuthService } from './service/twostepauth.service.js';
import { TwoStepAuthController } from './controllers/email.twostepauth.controller.js';
import { SwitchTwoStepAuthController } from './controllers/email.switchtwostepauth.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      EmailEntetyForReg,
      Users,
      codeEntitySwithTwoStepAuth,
      codeEntityTwoStepAuth,
      codeEntityEditeEmail,
      codeEntityEditePassword,
      AuthSessionEntity,
      codeEntityCheckEmail,
    ]),
    UsersModule,
  ],
  controllers: [EmailController, TwoStepAuthController, SwitchTwoStepAuthController],
  providers: [CheckEmailService, EditeEmailService, RegEmailService, SwithTwoStepAuthService, TwoStepAuthService, EditePasswordService],
  exports: [CheckEmailService, EditeEmailService, EditePasswordService, RegEmailService, SwithTwoStepAuthService, TwoStepAuthService],
})
export class EmailModule {}

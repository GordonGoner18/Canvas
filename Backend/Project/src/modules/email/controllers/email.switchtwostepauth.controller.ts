  import { Body, Controller, Get, Patch, Req } from '@nestjs/common';
  import { SwithTwoStepAuthService } from '../service/switchtwosteauth.service.js';
  import { UsersEditService } from '../../users/service/users.edite.service.js';
  import type {Request} from 'express'
  import { SESSION_COOKIE_NAME } from '../../../common/const/consts.js';
  import { CodeDto } from '../dto/create-email.dto.js';

  @Controller('api/email/swithtwostepauth')
  export class SwitchTwoStepAuthController {
    constructor(
      private readonly switchTwoStepAuthService: SwithTwoStepAuthService,
      private readonly usersEditService: UsersEditService,
    ) {}

    @Get('sendcode')
    async SendCode(@Req() req: Request){
      const authToken = req.cookies[SESSION_COOKIE_NAME]
      await this.switchTwoStepAuthService.sendCode(authToken)
    }
    
    @Patch('switch')
    async switchTwoStepAuth(@Body() body: CodeDto,@Req() req: Request){
      const authToken = req.cookies[SESSION_COOKIE_NAME]
      await this.switchTwoStepAuthService.checkCode(body, authToken)
      return await this.usersEditService.swithTwoStepAuth(authToken)
    }
    
  }

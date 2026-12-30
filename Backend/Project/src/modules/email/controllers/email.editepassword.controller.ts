import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { SwithTwoStepAuthService } from '../service/switchtwosteauth.service.js';
import { UsersEditService } from '../../users/service/users.edite.service.js';
import type {Request, Response} from 'express'
import { EditePasswordService } from '../service/editepassword.service.js';

@Controller('api/email/editepassword')
export class EditPasswordCodeController {
  constructor(
    private readonly EditePasswordService: EditePasswordService ,
    private readonly usersEditService: UsersEditService,
  ) {}


  
}
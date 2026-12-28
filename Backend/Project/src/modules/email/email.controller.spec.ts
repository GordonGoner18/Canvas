import { UsersService } from '../users/service/users.service.js';
import { Test, TestingModule } from '@nestjs/testing';
import { EmailController } from './controllers/email.reg.controller.js';
import { RegEmailService } from './service/regemail.service.js';

describe('EmailController', () => {
  let controller: EmailController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EmailController],
      providers: [
        { provide: RegEmailService, useValue: {} },
        { provide: UsersService, useValue: {} },
      ],
    }).compile();

    controller = module.get<EmailController>(EmailController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

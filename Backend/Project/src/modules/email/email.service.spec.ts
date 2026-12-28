import { getRepositoryToken } from '@nestjs/typeorm';
import { Users } from '../users/entities/user.entity.js';
import { EmailEntetyForReg } from './entities/codes.entity.js';
import { Test, TestingModule } from '@nestjs/testing';
import { RegEmailService as EmailService } from './service/regemail.service.js';

describe('EmailService', () => {
  let service: EmailService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmailService,
        { provide: getRepositoryToken(EmailEntetyForReg), useValue: {} },
        { provide: getRepositoryToken(Users), useValue: {} },
      ],
    }).compile();

    service = module.get<EmailService>(EmailService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

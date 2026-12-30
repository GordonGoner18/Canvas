import { ConflictException, GoneException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from 'bcrypt';
import { randomInt } from 'node:crypto';
import { MoreThan, Repository } from 'typeorm';
import { CODE_LIMIT_MS } from '../../../common/const/consts.js';
import { CookieUtils } from '../../../common/utils/cookie.js';
import { formatRemainingTime } from '../../../common/utils/timeutils.js';
import { Users } from '../../users/entities/user.entity.js';
import type { CodeDto } from '../dto/create-email.dto.js';
import { codeEntityEditePassword } from '../entities/codes.entity.js';
import { RegEmailService } from './regemail.service.js';

@Injectable()
export class EditePasswordService {
  constructor(
    @InjectRepository(Users) private readonly usersRepository: Repository<Users>,
    @InjectRepository(codeEntityEditePassword)
    private readonly passwordCodeRepository: Repository<codeEntityEditePassword>,
    private readonly cookieUtils: CookieUtils,
    private readonly mailService: RegEmailService,
  ) {}

  async sendCode(token: string): Promise<void> {
    const userId = await this.cookieUtils.requireUserId(token);
    const user = await this.usersRepository.findOne({
      select: { email: true },
      where: { id: userId },
    });
    if (!user) throw new NotFoundException('Пользователь не найден');

    const [existingCode] = await this.passwordCodeRepository.query<Pick<codeEntityEditePassword, 'expiresAt'>[]>(
      'SELECT "expiresAt" FROM "code_edite_password" WHERE "userId" = $1 ORDER BY id DESC LIMIT 1',
      [userId],
    );
    if (existingCode && existingCode.expiresAt.getTime() > Date.now()) {
      throw new ConflictException(`Повторите через ${formatRemainingTime(existingCode.expiresAt.getTime())}`);
    }

    const code = randomInt(0, 1_000_000).toString().padStart(6, '0');
    const hash = await bcrypt.hash(code, 10);
    const expiresAt = new Date(Date.now() + CODE_LIMIT_MS);

    await this.passwordCodeRepository.query(
      'INSERT INTO "code_edite_password" (code, "userId", "expiresAt", email) VALUES ($1, $2, $3, $4)',
      [hash, userId, expiresAt, user.email],
    );
    await this.mailService.SendEmail({
      email: user.email,
      message: `Код для смены пароля: ${code}`,
      subject: 'Смена пароля в Canvas',
    }).catch(async error => {
      await this.passwordCodeRepository.delete({ code: hash });
      throw error;
    });
  }

  async checkCode(body: CodeDto, token: string): Promise<void> {
    const userId = await this.cookieUtils.requireUserId(token);
    const [entry] = await this.passwordCodeRepository.query<Pick<codeEntityEditePassword, 'id' | 'code' | 'expiresAt'>[]>(
      'SELECT id, code, "expiresAt" FROM "code_edite_password" WHERE "userId" = $1 ORDER BY id DESC LIMIT 1',
      [userId],
    );

    if (!entry) throw new NotFoundException('Код не найден');
    if (entry.expiresAt.getTime() <= Date.now()) throw new GoneException('Код просрочен');
    if (!(await bcrypt.compare(body.code, entry.code))) throw new ConflictException('Неверный код');

    const consumed = await this.passwordCodeRepository.delete({
      id: entry.id,
      expiresAt: MoreThan(new Date()),
    });
    if (consumed.affected !== 1) throw new GoneException('Код больше не действует');
  }
}

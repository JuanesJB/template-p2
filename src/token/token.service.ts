import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Token } from './entities/token.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class TokenService {
  private readonly logger = new Logger(TokenService.name);

  constructor(
    @InjectRepository(Token)
    private readonly tokenRepository: Repository<Token>,
  ) {}

  async create() {
    try {
      const token = this.tokenRepository.create({
        token: randomUUID(),
        active: true,
        reqLeft: 10,
      });
      await this.tokenRepository.save(token);
      return token;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async canUse(idToken: string): Promise<boolean> {
    try {
      const token = await this.tokenRepository.findOneBy({ id: idToken });
      if (!token) {
        return false;
      }
      return token.active && token.reqLeft > 0;
    } catch (error) {
      this.logger.error(error);
      return false;
    }
  }

  async reduceReqLeft(idToken: string) {
    try {
      const token = await this.tokenRepository.findOneBy({ id: idToken });
      if (!token) {
        throw new NotFoundException(`Token con id ${idToken} no encontrado`);
      }
      if (token.reqLeft > 0) {
        token.reqLeft -= 1;
        await this.tokenRepository.save(token);
      }
      return token;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async findOne(id: string) {
    try {
      const token = await this.tokenRepository.findOneBy({ id });
      if (!token) {
        throw new NotFoundException(`Token con id ${id} no encontrado`);
      }
      return token;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  private handleDBExceptions(error: any) {
    if (error.code === '23505') {
      throw new BadRequestException(error.detail);
    }
    this.logger.error(error);
    throw new InternalServerErrorException('Unexpected error, check logs');
  }
}

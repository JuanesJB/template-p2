import { Controller, Get, Post, Patch, Param, ParseUUIDPipe } from '@nestjs/common';
import { TokenService } from './token.service';

@Controller('token')
export class TokenController {
  constructor(private readonly tokenService: TokenService) {}

  @Post()
  create() {
    return this.tokenService.create();
  }

  @Get(':idToken')
  canUse(@Param('idToken', ParseUUIDPipe) idToken: string) {
    return this.tokenService.canUse(idToken);
  }

  @Patch('reduce/:idToken')
  reduceReqLeft(@Param('idToken', ParseUUIDPipe) idToken: string) {
    return this.tokenService.reduceReqLeft(idToken);
  }
}

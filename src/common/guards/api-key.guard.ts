import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { TokenService } from '../../token/token.service';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private readonly tokenService: TokenService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const tokenId = request.headers['x-api-key'] || request.headers['x-api-token'];

    if (!tokenId) {
      throw new UnauthorizedException('Token no proporcionado');
    }

    const canUse = await this.tokenService.canUse(tokenId);
    if (!canUse) {
      throw new UnauthorizedException('Token inválido o sin solicitudes restantes');
    }

    request.tokenId = tokenId;

    return true;
  }
}


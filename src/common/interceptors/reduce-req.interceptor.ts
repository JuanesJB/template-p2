import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { TokenService } from '../../token/token.service';

@Injectable()
export class ReduceReqInterceptor implements NestInterceptor {
  constructor(private readonly tokenService: TokenService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      tap(async () => {
        const request = context.switchToHttp().getRequest();
        const tokenId = request.tokenId;
        if (tokenId) {
          await this.tokenService.reduceReqLeft(tokenId);
        }
      }),
    );
  }
}


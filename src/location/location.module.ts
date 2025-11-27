import { Module } from '@nestjs/common';
import { LocationService } from './location.service';
import { LocationController } from './location.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Location } from './entities/location.entity';
import { Character } from '../character/entities/character.entity';
import { TokenModule } from '../token/token.module';
import { ReduceReqInterceptor } from '../common/interceptors/reduce-req.interceptor';
import { ApiKeyGuard } from '../common/guards/api-key.guard';

@Module({
  controllers: [LocationController],
  providers: [LocationService, ReduceReqInterceptor, ApiKeyGuard],
  imports: [
    TypeOrmModule.forFeature([Location, Character]),
    TokenModule,
  ],
})
export class LocationModule {}

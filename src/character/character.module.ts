import { Module } from '@nestjs/common';
import { CharacterService } from './character.service';
import { CharacterController } from './character.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Character } from './entities/character.entity';
import { Location } from '../location/entities/location.entity';
import { TokenModule } from '../token/token.module';
import { ReduceReqInterceptor } from '../common/interceptors/reduce-req.interceptor';
import { ApiKeyGuard } from '../common/guards/api-key.guard';

@Module({
  controllers: [CharacterController],
  providers: [CharacterService, ReduceReqInterceptor, ApiKeyGuard],
  imports: [
    TypeOrmModule.forFeature([Character, Location]),
    TokenModule,
  ],
})
export class CharacterModule {}

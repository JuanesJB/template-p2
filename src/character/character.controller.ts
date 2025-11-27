import {
  Controller,
  Post,
  Body,
  Patch,
  Param,
  Get,
  UseGuards,
  UseInterceptors,
  ParseUUIDPipe,
} from '@nestjs/common';
import { CharacterService } from './character.service';
import { CreateCharacterDto } from './dto/create-character.dto';
import { ApiKeyGuard } from '../common/guards/api-key.guard';
import { ReduceReqInterceptor } from '../common/interceptors/reduce-req.interceptor';

@Controller('character')
@UseGuards(ApiKeyGuard)
@UseInterceptors(ReduceReqInterceptor)
export class CharacterController {
  constructor(private readonly characterService: CharacterService) {}

  @Post()
  create(@Body() createCharacterDto: CreateCharacterDto) {
    return this.characterService.create(createCharacterDto);
  }

  @Patch(':id/favorites/:locationId')
  addFavorite(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('locationId', ParseUUIDPipe) locationId: string,
  ) {
    return this.characterService.addFavorite(id, locationId);
  }

  @Get(':id/taxes')
  calculateTaxes(@Param('id', ParseUUIDPipe) id: string) {
    return this.characterService.calculateTaxes(id);
  }
}

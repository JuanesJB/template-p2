import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCharacterDto } from './dto/create-character.dto';
import { Character } from './entities/character.entity';
import { Location } from '../location/entities/location.entity';

@Injectable()
export class CharacterService {
  private readonly logger = new Logger(CharacterService.name);

  constructor(
    @InjectRepository(Character)
    private readonly characterRepository: Repository<Character>,
    @InjectRepository(Location)
    private readonly locationRepository: Repository<Location>,
  ) {}

  async create(createCharacterDto: CreateCharacterDto) {
    try {
      const character = this.characterRepository.create({
        ...createCharacterDto,
        employee: createCharacterDto.employee ?? false,
      });
      await this.characterRepository.save(character);
      return character;
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async addFavorite(characterId: string, locationId: string) {
    try {
      const character = await this.characterRepository.findOne({
        where: { id: characterId },
        relations: ['favoriteLocations'],
      });

      if (!character) {
        throw new NotFoundException(
          `Personaje con id ${characterId} no encontrado`,
        );
      }

      const location = await this.locationRepository.findOneBy({ id: locationId });

      if (!location) {
        throw new NotFoundException(
          `Locación con id ${locationId} no encontrada`,
        );
      }

      const isAlreadyFavorite = character.favoriteLocations.some(
        (loc) => loc.id === locationId,
      );

      if (isAlreadyFavorite) {
        throw new BadRequestException(
          'La locación ya está en los favoritos del personaje',
        );
      }

      character.favoriteLocations.push(location);
      await this.characterRepository.save(character);

      return character;
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      ) {
        throw error;
      }
      this.handleDBExceptions(error);
    }
  }

  async calculateTaxes(characterId: string) {
    try {
      const character = await this.characterRepository.findOne({
        where: { id: characterId },
        relations: ['property'],
      });

      if (!character) {
        throw new NotFoundException(
          `Personaje con id ${characterId} no encontrado`,
        );
      }

      if (!character.property) {
        return { taxDebt: 0 };
      }

      const coef = character.employee ? 0.08 : 0.03;
      const taxDebt = character.property.cost * (1 + coef);

      return { taxDebt: Number(taxDebt.toFixed(2)) };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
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

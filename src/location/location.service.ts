import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateLocationDto } from './dto/create-location.dto';
import { Location } from './entities/location.entity';
import { Character } from '../character/entities/character.entity';

@Injectable()
export class LocationService {
  private readonly logger = new Logger(LocationService.name);

  constructor(
    @InjectRepository(Location)
    private readonly locationRepository: Repository<Location>,
    @InjectRepository(Character)
    private readonly characterRepository: Repository<Character>,
  ) {}

  async create(createLocationDto: CreateLocationDto) {
    try {
      const owner = await this.characterRepository.findOne({
        where: { id: createLocationDto.ownerId },
        relations: ['property'],
      });

      if (!owner) {
        throw new NotFoundException(
          `Dueño con id ${createLocationDto.ownerId} no existe`,
        );
      }

      if (owner.property) {
        throw new BadRequestException(
          'El personaje ya posee otra propiedad',
        );
      }

      const location = this.locationRepository.create({
        name: createLocationDto.name,
        type: createLocationDto.type,
        cost: createLocationDto.cost,
        owner: owner,
      });

      await this.locationRepository.save(location);

      return location;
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

  async findAll() {
    try {
      return await this.locationRepository.find({
        relations: {
          favoriteVisitors: true,
          owner: true,
        },
      });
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

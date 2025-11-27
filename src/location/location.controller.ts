import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { LocationService } from './location.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { ApiKeyGuard } from '../common/guards/api-key.guard';
import { ReduceReqInterceptor } from '../common/interceptors/reduce-req.interceptor';

@Controller('location')
@UseGuards(ApiKeyGuard)
@UseInterceptors(ReduceReqInterceptor)
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  @Post()
  create(@Body() createLocationDto: CreateLocationDto) {
    return this.locationService.create(createLocationDto);
  }

  @Get()
  findAll() {
    return this.locationService.findAll();
  }
}

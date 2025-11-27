import { IsString, IsNumber, IsPositive, IsUUID, MinLength } from 'class-validator';

export class CreateLocationDto {
  @IsString()
  @MinLength(1)
  name: string;

  @IsString()
  @MinLength(1)
  type: string;

  @IsNumber()
  @IsPositive()
  cost: number;

  @IsUUID()
  ownerId: string;
}

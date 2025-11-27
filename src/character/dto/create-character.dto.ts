import { IsString, IsNumber, IsBoolean, IsOptional, IsPositive, MinLength } from 'class-validator';

export class CreateCharacterDto {
  @IsString()
  @MinLength(1)
  name: string;

  @IsNumber()
  @IsPositive()
  salary: number;

  @IsBoolean()
  @IsOptional()
  employee?: boolean;
}

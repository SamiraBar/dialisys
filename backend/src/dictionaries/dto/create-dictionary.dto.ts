import { IsString, IsOptional, IsBoolean, IsUUID } from 'class-validator';

export class CreateDictionaryDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsUUID()
  typeId?: string;
}

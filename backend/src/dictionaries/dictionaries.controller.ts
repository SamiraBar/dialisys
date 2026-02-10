import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { DictionariesService } from './dictionaries.service';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';

@Controller('dict')
export class DictionariesController {
  constructor(private readonly dictionariesService: DictionariesService) {}

  @Get(':name')
  findAll(@Param('name') name: string, @Query('q') query?: string) {
    return this.dictionariesService.findAll(name, query);
  }

  @Get(':name/:id')
  findOne(@Param('name') name: string, @Param('id') id: string) {
    return this.dictionariesService.findOne(name, id);
  }

  @Post(':name')
  create(@Param('name') name: string, @Body() dto: CreateDictionaryDto) {
    return this.dictionariesService.create(name, dto);
  }

  @Put(':name/:id')
  update(
    @Param('name') name: string,
    @Param('id') id: string,
    @Body() dto: Partial<CreateDictionaryDto>,
  ) {
    return this.dictionariesService.update(name, id, dto);
  }

  @Delete(':name/:id')
  remove(@Param('name') name: string, @Param('id') id: string) {
    return this.dictionariesService.remove(name, id);
  }
}

import {
  Controller, Get, Post, Put, Patch, Delete, Body, Param, Query,
  UseInterceptors, UploadedFile, ValidationPipe, UsePipes
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MulterError, diskStorage } from 'multer';
import { AgencyService } from './agency.service';
import { CreateAgencyDto } from './dto/create-agency.dto';
import { UpdateAgencyDto } from './dto/update-agency.dto';
import { UpdateCountryDto } from './dto/update-country.dto';

@Controller('agency')
export class AgencyController {
  constructor(private readonly agencyService: AgencyService) {}

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 4 * 1024 * 1024 },
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.pdf$/)) {
          return cb(new MulterError('LIMIT_UNEXPECTED_FILE', 'pdf only'), false);
        }
        cb(null, true);
      },
      storage: diskStorage({
        destination: './uploads/agencies',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now();
          const clean = file.originalname.replace(/\s+/g, '_');
          cb(null, `${uniqueSuffix}-${clean}`);
        },
      }),
    }),
  )
  create(@Body() dto: CreateAgencyDto, @UploadedFile() file?: Express.Multer.File) {
    return this.agencyService.create({ ...dto, fileName: file?.filename });
  }

  @Get()
  findAll(@Query('page', new ValidationPipe({ transform: true })) page = 1,
          @Query('limit', new ValidationPipe({ transform: true })) limit = 10) {
    return this.agencyService.findAll(page, limit);
  }

  @Get(':id')
  findOne(@Param('id', new ValidationPipe()) id: number) {
    return this.agencyService.findOne(id);
  }

  @Put(':id')
  update(@Param('id', new ValidationPipe()) id: number,
         @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })) dto: UpdateAgencyDto) {
    return this.agencyService.update(id, dto);
  }

  @Patch(':id')
  partialUpdate(@Param('id', new ValidationPipe()) id: number,
                @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })) dto: UpdateAgencyDto) {
    return this.agencyService.partialUpdate(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', new ValidationPipe()) id: number) {
    return this.agencyService.remove(id);
  }

  @Patch(':id/country')
  updateCountry(@Param('id', new ValidationPipe()) id: number,
                @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })) dto: UpdateCountryDto) {
    return this.agencyService.updateCountry(id, dto);
  }

  @Get('by-date')
  getByJoiningDate(@Query('date', new ValidationPipe()) date: string) {
    return this.agencyService.getByJoiningDate(date);
  }

  @Get('default-country')
  getDefaultCountryUsers() {
    return this.agencyService.getDefaultCountryUsers();
  }

  @Get('search/by-name')
  search(@Query('keyword', new ValidationPipe()) keyword: string) {
    return this.agencyService.searchByName(keyword);
  }
}

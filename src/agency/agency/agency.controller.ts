import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseInterceptors,
  UploadedFile,
  ValidationPipe,
  UsePipes,
  ParseIntPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage, MulterError } from 'multer';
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
        if (!file.originalname.match(/\.(pdf)$/)) {
          return cb(new MulterError('LIMIT_UNEXPECTED_FILE', 'pdf only'), false);
        }
        cb(null, true);
      },
      storage: diskStorage({
        destination: './uploads/agencies',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now();
          const originalName = file.originalname.replace(/\s+/g, '_');
          cb(null, uniqueSuffix + '-' + originalName);
        },
      }),
    }),
  )
  create(
    @Body() dto: CreateAgencyDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    if (file) dto['fileName'] = file.originalname;
    return this.agencyService.create(dto);
  }

  @Get()
  findAll(
    @Query('page', new ValidationPipe({ transform: true })) page = 1,
    @Query('limit', new ValidationPipe({ transform: true })) limit = 10,
  ) {
    return this.agencyService.findAll(page, limit);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.agencyService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    updateDto: UpdateAgencyDto,
  ) {
    return this.agencyService.update(id, updateDto);
  }

  @Patch(':id')
  partialUpdate(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    updateDto: UpdateAgencyDto,
  ) {
    return this.agencyService.partialUpdate(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.agencyService.remove(id);
  }

  @Get(':id/jobs')
  getAgencyJobs(@Param('id', ParseIntPipe) id: number) {
    return this.agencyService.getAgencyJobs(id);
  }

  @Get('search/by-name')
  search(@Query('keyword', new ValidationPipe()) keyword: string) {
    if (!keyword || keyword.trim() === '') {
      return { message: 'Keyword is required', total: 0, data: [] };
    }
    return this.agencyService.searchByName(keyword);
  }

  @Patch(':id/country')
  updateCountry(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    dto: UpdateCountryDto,
  ) {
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
}

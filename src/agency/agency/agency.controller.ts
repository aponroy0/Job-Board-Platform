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
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AgencyService } from './agency.service';
import { CreateAgencyDto } from './dto/create-agency.dto';
import { UpdateAgencyDto } from './dto/update-agency.dto';
import { diskStorage, MulterError } from 'multer';



@Controller('agency')
export class AgencyController {
  constructor(private readonly agencyService: AgencyService) {}
  
  @Post()
  @UsePipes(new ValidationPipe())
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize:   4 * 1024 * 1024 },
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.(pdf)$/)) {
          return cb(new MulterError('LIMIT_UNEXPECTED_FILE','pdf only'), false);
        }
        cb(null, true);
      },
      storage: diskStorage({
        destination: './uploads/agencies',
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now();
          const originalName = file.originalname.replace(/\s+/g, '_');
          cb(null, uniqueSuffix + '-' + originalName);
        }
      }),
    })
  )
  create(
    @Body()
    createAgencyDto: CreateAgencyDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.agencyService.create(createAgencyDto, file);
  }

  @Get()
  findAll(
    @Query('page', new ValidationPipe({ transform: true })) page = 1,
    @Query('limit', new ValidationPipe({ transform: true })) limit = 10,
  ) {
    return this.agencyService.findAll(page, limit);
  }

  @Get(':id')
  findOne(@Param('id', new ValidationPipe()) id: string) {
    return this.agencyService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', new ValidationPipe()) id: string,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    updateDto: UpdateAgencyDto,
  ) {
    return this.agencyService.update(id, updateDto);
  }

  @Patch(':id')
  partialUpdate(
    @Param('id', new ValidationPipe()) id: string,
    @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
    updateDto: UpdateAgencyDto,
  ) {
    return this.agencyService.partialUpdate(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', new ValidationPipe()) id: string) {
    return this.agencyService.remove(id);
  }

  @Get(':id/jobs')
  getAgencyJobs(@Param('id', new ValidationPipe()) id: string) {
    return this.agencyService.getAgencyJobs(id);
  }

  @Get('search/by-name')
  search(@Query('keyword', new ValidationPipe()) keyword: string) {
    if (!keyword || keyword.trim() === '') {
      return { message: 'Keyword is required', total: 0, data: [] };
    }
    return this.agencyService.searchByName(keyword);
  }
}

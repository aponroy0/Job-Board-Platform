import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { AgencyService } from './agency.service';
import { CreateAgencyDto } from './dto/create-agency.dto';
import { UpdateAgencyDto } from './dto/update-agency.dto';
import { JwtAuthGuard } from '../agency/auth/guards/jwt.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { fileUploadOptions } from './utils/fileUpload';

@Controller('agency')
export class AgencyController {
  constructor(private readonly agencyService: AgencyService) {}

  @Post()
  createAgency(@Body() dto: CreateAgencyDto) {
    return this.agencyService.createAgency(dto);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getAgency(@Param('id') id: number) {
    return this.agencyService.getAgencyById(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  updateAgency(@Param('id') id: number, @Body() dto: UpdateAgencyDto) {
    return this.agencyService.updateAgency(id, dto);
  }

  @Post(':id/client')
  @UseGuards(JwtAuthGuard)
  addClient(@Param('id') agencyId: number, @Body() dto: any) {
    return this.agencyService.addClient(agencyId, dto);
  }

  @Get(':id/clients')
  @UseGuards(JwtAuthGuard)
  getClients(@Param('id') agencyId: number) {
    return this.agencyService.getClientsByAgency(agencyId);
  }

  @Post('client/:clientId/job')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file', fileUploadOptions))
  addJob(@Param('clientId') clientId: number, @Body() dto: any, @UploadedFile() file: Express.Multer.File) {
    return this.agencyService.addJob(clientId, dto, file);
  }

  @Delete('job/:jobId')
  @UseGuards(JwtAuthGuard)
  deleteJob(@Param('jobId') jobId: number) {
    return this.agencyService.deleteJob(jobId);
  }
}

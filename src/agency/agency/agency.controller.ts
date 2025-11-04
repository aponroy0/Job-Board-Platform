import {Controller,Get,Post,Put,Patch,Delete,Body,Param,Query,} from '@nestjs/common';


import { AgencyService } from './agency.service';
import { CreateAgencyDto } from './dto/create-agency.dto';
import { UpdateAgencyDto } from './dto/update-agency.dto';

@Controller('agency')
export class AgencyController {
  constructor(private readonly agencyService: AgencyService) {}

 @Post()
  create(@Body() createAgencyDto: CreateAgencyDto) {
    return this.agencyService.create(createAgencyDto);   }
@Get()
  findAll(@Query('page') page: number, @Query('limit') limit: number) {
    return this.agencyService.findAll(page, limit);   }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.agencyService.findOne(id);  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateDto: UpdateAgencyDto) {
    return this.agencyService.update(id, updateDto);
  }
  @Patch(':id')
  partialUpdate(@Param('id') id: string, @Body() updateDto: UpdateAgencyDto) {
    return this.agencyService.partialUpdate(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.agencyService.remove(id);
  }

  @Get(':id/jobs')
  getAgencyJobs(@Param('id') id: string) {
    return this.agencyService.getAgencyJobs(id);
  }

  @Get('search/by-name')
  search(@Query('keyword') keyword: string) {
    return this.agencyService.searchByName(keyword);
  }
}

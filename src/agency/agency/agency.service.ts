import { Injectable } from '@nestjs/common';
import { CreateAgencyDto } from './dto/create-agency.dto';
import { UpdateAgencyDto } from './dto/update-agency.dto';

export interface Agency {
  id: string;
  name: string;
  email: string;
  description?: string;
}


@Injectable()
export class AgencyService {
  private agencies: any[] = [];

  create(dto: CreateAgencyDto) {
    const newAgency: Agency = { id: Date.now().toString(), ...dto };
    this.agencies.push(newAgency);
    return { message: 'Agency created successfully', data: newAgency };
  }

  findAll(page = 1, limit = 10) {
    const start = (page - 1) * limit;
    const end = page * limit;
    return {
      message: 'All agencies fetched successfully',
      data: this.agencies.slice(start, end),
      total: this.agencies.length,
      page,
      limit,
    };
  }

  findOne(id: string) {
    const agency = this.agencies.find((a) => a.id === id);
    if (!agency) return { message: 'Agency not found' };
    return { message: 'Agency found', data: agency };
  }

  update(id: string, dto: UpdateAgencyDto) {
    const index = this.agencies.findIndex((a) => a.id === id);
    if (index === -1) return { message: 'Agency not found' };
    this.agencies[index] = { ...this.agencies[index], ...dto };
    return { message: 'Agency updated successfully', data: this.agencies[index] };
  }

  partialUpdate(id: string, dto: UpdateAgencyDto) {
    return this.update(id, dto);
  }

  remove(id: string) {
    const exists = this.agencies.some((a) => a.id === id);
    if (!exists) return { message: 'Agency not found' };
    this.agencies = this.agencies.filter((a) => a.id !== id);
    return { message: 'Agency deleted successfully' };
  }

  getAgencyJobs(id: string) {
    const agency = this.agencies.find((a) => a.id === id);
    if (!agency) return { message: 'Agency not found' };
    return {
      message: `Jobs under agency ${agency.name}`,
      data: [
        { id: 1, title: 'Frontend Developer' },
        { id: 2, title: 'Backend Engineer' },
      ],
    };
  }

searchByName(keyword: string) {
  if (!keyword) {
    return { message: 'Keyword required', total: 0, data: [] };
  }

  const results = this.agencies.filter((a) =>
    a?.name?.toLowerCase().includes(keyword.toLowerCase()),
  );

  return {
    
    message: 'Search results found',
    
    total: results.length,
    data: results,
  };
}

}

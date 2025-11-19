import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Agency } from './agency.entity';
import { CreateAgencyDto } from './dto/create-agency.dto';
import { UpdateAgencyDto } from './dto/update-agency.dto';
import { UpdateCountryDto } from './dto/update-country.dto';

@Injectable()
export class AgencyService {
  constructor(
    @InjectRepository(Agency)
    private readonly agencyRepo: Repository<Agency>,
  ) {}

  async create(dto: CreateAgencyDto) {
    const agency = this.agencyRepo.create(dto);
    await this.agencyRepo.save(agency);
    return { message: 'Agency created successfully', data: agency };
  }

  async findAll(page = 1, limit = 10) {
    const [data, total] = await this.agencyRepo.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
    });
    return { message: 'All agencies fetched', data, total, page, limit };
  }

  async findOne(id: number) {
    const agency = await this.agencyRepo.findOne({ where: { id } });
    if (!agency) throw new NotFoundException('Agency not found');
    return { message: 'Agency found', data: agency };
  }

  async update(id: number, dto: UpdateAgencyDto) {
    const agency = await this.agencyRepo.findOne({ where: { id } });
    if (!agency) throw new NotFoundException('Agency not found');
    Object.assign(agency, dto);
    await this.agencyRepo.save(agency);
    return { message: 'Agency updated successfully', data: agency };
  }

  async partialUpdate(id: number, dto: UpdateAgencyDto) {
    return this.update(id, dto);
  }

  async remove(id: number) {
    const agency = await this.agencyRepo.findOne({ where: { id } });
    if (!agency) throw new NotFoundException('Agency not found');
    await this.agencyRepo.remove(agency);
    return { message: 'Agency deleted successfully' };
  }

  async updateCountry(id: number, dto: UpdateCountryDto) {
    const agency = await this.agencyRepo.findOne({ where: { id } });
    if (!agency) throw new NotFoundException('Agency not found');
    agency.country = dto.country;
    await this.agencyRepo.save(agency);
    return { message: 'Country updated successfully', data: agency };
  }

  async getByJoiningDate(date: string) {
    const users = await this.agencyRepo
      .createQueryBuilder('agency')
      .where('DATE(agency.joiningDate) = :date', { date })
      .getMany();
    return { message: 'Users fetched', total: users.length, data: users };
  }

  async getDefaultCountryUsers() {
    const users = await this.agencyRepo.find({ where: { country: 'Unknown' } });
    return { message: 'Users fetched', total: users.length, data: users };
  }

  async searchByName(keyword: string) {
    const users = await this.agencyRepo
      .createQueryBuilder('agency')
      .where('LOWER(agency.name) LIKE :keyword', { keyword: `%${keyword.toLowerCase()}%` })
      .getMany();
    return { message: 'Search results', total: users.length, data: users };
  }

  async getAgencyJobs(id: number) {
    const agency = await this.agencyRepo.findOne({ where: { id } });
    if (!agency) throw new NotFoundException('Agency not found');
    return {
      message: `Jobs under agency ${agency.name}`,
      data: [
        { id: 1, title: 'Frontend Developer' },
        { id: 2, title: 'Backend Engineer' },
      ],
    };
  }
}

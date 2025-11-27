import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Agency } from './entities/agency.entity';
import { Client } from './entities/client.entity';
import { Job } from './entities/job.entity';
import { CreateAgencyDto } from './dto/create-agency.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AgencyService {
  constructor(
    @InjectRepository(Agency) private agencyRepo: Repository<Agency>,
    @InjectRepository(Client) private clientRepo: Repository<Client>,
    @InjectRepository(Job) private jobRepo: Repository<Job>,
  ) {}

  async createAgency(dto: CreateAgencyDto) {
    const existing = await this.agencyRepo.findOneBy({ email: dto.email });
    if (existing) {
      throw new HttpException('Email already exists', HttpStatus.CONFLICT);
    }
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const agency = this.agencyRepo.create({ ...dto, password: hashedPassword });
    return this.agencyRepo.save(agency);
  }

  async getAgencyById(id: number) {
    const agency = await this.agencyRepo.findOne({ where: { id }, relations: ['clients'] });
    if (!agency) throw new HttpException('Agency not found', HttpStatus.NOT_FOUND);
    return agency;
  }

  async updateAgency(id: number, dto: Partial<CreateAgencyDto>) {
    const agency = await this.agencyRepo.findOneBy({ id });
    if (!agency) throw new HttpException('Agency not found', HttpStatus.NOT_FOUND);
    Object.assign(agency, dto);
    return this.agencyRepo.save(agency);
  }

  async addClient(agencyId: number, dto: any) {
    const agency = await this.agencyRepo.findOneBy({ id: agencyId });
    if (!agency) throw new HttpException('Agency not found', HttpStatus.NOT_FOUND);
    const client = this.clientRepo.create({ ...dto, agency });
    return this.clientRepo.save(client);
  }

  async getClientsByAgency(agencyId: number) {
    return this.clientRepo.find({ where: { agency: { id: agencyId } } });
  }

  async addJob(clientId: number, dto: any, file: Express.Multer.File) {
    const client = await this.clientRepo.findOneBy({ id: clientId });
    if (!client) throw new HttpException('Client not found', HttpStatus.NOT_FOUND);
    const job = this.jobRepo.create({ ...dto, client, attachment: file?.filename });
    return this.jobRepo.save(job);
  }

  async deleteJob(jobId: number) {
    const job = await this.jobRepo.findOneBy({ id: jobId });
    if (!job) throw new HttpException('Job not found', HttpStatus.NOT_FOUND);
    return this.jobRepo.remove(job);
  }
}

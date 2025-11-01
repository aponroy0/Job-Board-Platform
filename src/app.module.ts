import { Module } from '@nestjs/common';
import { AdminModule } from './admin/admin/admin.module';
import { AgencyModule } from './agency/agency/agency.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmployeeModule } from './employee/employee/employee.module';
import { JobseekerModule } from './jobSeeker/jobseeker/jobseeker.module';

@Module({
  imports: [AdminModule, AgencyModule, EmployeeModule, JobseekerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminModule } from './admin/admin/admin.module';
import { AgencyModule } from './agency/agency/agency.module';
import { EmployeeModule } from './employee/employee/employee.module';
import { JobseekerModule } from './jobSeeker/jobseeker/jobseeker.module';

import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    AdminModule,
    AgencyModule,
    EmployeeModule,
    JobseekerModule,

    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306, 
      username: 'root',
      password: 'mmmm',
      database: 'Agency',
      autoLoadEntities: true,
      synchronize: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

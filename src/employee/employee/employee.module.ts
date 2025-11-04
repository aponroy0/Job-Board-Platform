import { Module } from '@nestjs/common';
import { EmployeeController } from './employee.controller';
//import { CoService } from './co/co.service';
import { EmployeeService } from './employee.service';

@Module({
  controllers: [EmployeeController],
 // providers: [CoService, EmployeeService]
})
export class EmployeeModule {}

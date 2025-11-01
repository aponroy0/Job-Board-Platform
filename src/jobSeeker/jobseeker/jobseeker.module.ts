import { Module } from '@nestjs/common';
import { JobseekerController } from './jobseeker.controller';
import { JobseekerService } from './jobseeker.service';

@Module({
  controllers: [JobseekerController],
  providers: [JobseekerService]
})
export class JobseekerModule {}

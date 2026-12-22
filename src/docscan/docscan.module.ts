import { Module } from '@nestjs/common';
import { DocscanService } from './docscan.service';
import { DocscanController } from './docscan.controller';

@Module({
  providers: [DocscanService],
  controllers: [DocscanController]
})
export class DocscanModule {}

import { Test, TestingModule } from '@nestjs/testing';
import { DocscanService } from './docscan.service';

describe('DocscanService', () => {
  let service: DocscanService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DocscanService],
    }).compile();

    service = module.get<DocscanService>(DocscanService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

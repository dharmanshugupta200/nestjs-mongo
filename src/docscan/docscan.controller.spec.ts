import { Test, TestingModule } from '@nestjs/testing';
import { DocscanController } from './docscan.controller';

describe('DocscanController', () => {
  let controller: DocscanController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DocscanController],
    }).compile();

    controller = module.get<DocscanController>(DocscanController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

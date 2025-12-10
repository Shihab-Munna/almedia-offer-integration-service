import { Test, TestingModule } from '@nestjs/testing';
import { Logger } from '@nestjs/common';
import { ExtractOffersJob } from './extract-offers.job';
import { OfferExtractionService } from '../services/offer-extraction.service';

describe('ExtractOffersJob', () => {
  let job: ExtractOffersJob;
  let extractionService: jest.Mocked<OfferExtractionService>;

  beforeEach(async () => {
    const mockExtractionService = {
      extractOffersFromAllProviders: jest.fn(),
      extractOffersFromProvider: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ExtractOffersJob,
        {
          provide: OfferExtractionService,
          useValue: mockExtractionService,
        },
      ],
    }).compile();

    job = module.get<ExtractOffersJob>(ExtractOffersJob);
    extractionService = module.get(OfferExtractionService);

    // Suppress logger output during tests
    Logger.prototype.log = jest.fn();
    Logger.prototype.warn = jest.fn();
    Logger.prototype.error = jest.fn();
  });

  describe('extractAll', () => {
    it('should extract offers from all providers', async () => {
      const results = new Map([
        ['offer1', { saved: 5, skipped: 1 }],
        ['offer2', { saved: 3, skipped: 0 }],
      ]);

      extractionService.extractOffersFromAllProviders.mockResolvedValue(results);

      await job.extractAll();

      expect(extractionService.extractOffersFromAllProviders).toHaveBeenCalled();
    });
  });

  describe('extractFromProvider', () => {
    it('should extract offers from specific provider', async () => {
      const result = { saved: 5, skipped: 1 };
      extractionService.extractOffersFromProvider.mockResolvedValue(result);

      const response = await job.extractFromProvider('offer1');

      expect(extractionService.extractOffersFromProvider).toHaveBeenCalledWith('offer1');
      expect(response).toEqual(result);
    });

    it('should handle errors gracefully', async () => {
      extractionService.extractOffersFromProvider.mockRejectedValue(
        new Error('Provider error'),
      );

      await expect(job.extractFromProvider('offer1')).rejects.toThrow('Provider error');
    });
  });
});


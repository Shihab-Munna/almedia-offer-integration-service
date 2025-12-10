import { Test, TestingModule } from '@nestjs/testing';
import { OffersController } from './offers.controller';
import { ExtractOffersJob } from './jobs/extract-offers.job';
import { OfferRepository } from './repositories/offer.repository';
import { Offer } from './entities/offer.entity';

describe('OffersController', () => {
  let controller: OffersController;
  let extractOffersJob: jest.Mocked<ExtractOffersJob>;
  let offerRepository: jest.Mocked<OfferRepository>;

  beforeEach(async () => {
    const mockExtractOffersJob = {
      extractAll: jest.fn(),
      extractFromProvider: jest.fn(),
    };

    const mockOfferRepository = {
      findAll: jest.fn(),
      findByProvider: jest.fn(),
      saveOffer: jest.fn(),
      saveOffers: jest.fn(),
      findBySlug: jest.fn(),
      findByProviderAndExternalId: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [OffersController],
      providers: [
        {
          provide: ExtractOffersJob,
          useValue: mockExtractOffersJob,
        },
        {
          provide: OfferRepository,
          useValue: mockOfferRepository,
        },
      ],
    }).compile();

    controller = module.get<OffersController>(OffersController);
    extractOffersJob = module.get(ExtractOffersJob);
    offerRepository = module.get(OfferRepository);
  });

  describe('extractAll', () => {
    it('should trigger extraction for all providers and return success', async () => {
      extractOffersJob.extractAll.mockResolvedValue(undefined);

      const result = await controller.extractAll();

      expect(extractOffersJob.extractAll).toHaveBeenCalledTimes(1);
      expect(result).toEqual({
        success: true,
        message: 'Extraction job completed successfully',
      });
    });

    it('should return error message when extraction fails', async () => {
      const errorMessage = 'Extraction failed';
      extractOffersJob.extractAll.mockRejectedValue(new Error(errorMessage));

      const result = await controller.extractAll();

      expect(result).toEqual({
        success: false,
        message: errorMessage,
      });
    });
  });

  describe('extractFromProvider', () => {
    it('should trigger extraction for specific provider and return success with result', async () => {
      const providerName = 'offer1';
      const mockResult = { saved: 5, skipped: 2 };
      extractOffersJob.extractFromProvider.mockResolvedValue(mockResult);

      const result = await controller.extractFromProvider(providerName);

      expect(extractOffersJob.extractFromProvider).toHaveBeenCalledWith(providerName);
      expect(extractOffersJob.extractFromProvider).toHaveBeenCalledTimes(1);
      expect(result).toEqual({
        success: true,
        message: `Extraction completed for provider: ${providerName}`,
        result: mockResult,
      });
    });

    it('should return error message when extraction fails', async () => {
      const providerName = 'offer1';
      const errorMessage = 'Provider not found';
      extractOffersJob.extractFromProvider.mockRejectedValue(new Error(errorMessage));

      const result = await controller.extractFromProvider(providerName);

      expect(result).toEqual({
        success: false,
        message: errorMessage,
      });
    });
  });

  describe('getAllOffers', () => {
    it('should return all offers when no provider filter is provided', async () => {
      const mockOffers: Offer[] = [
        {
          id: 1,
          name: 'Offer 1',
          slug: 'offer1-123',
          description: 'Description 1',
          requirements: 'Requirements 1',
          thumbnail: 'https://example.com/img1.jpg',
          isDesktop: 1,
          isAndroid: 0,
          isIos: 1,
          offerUrlTemplate: 'https://example.com/offer1',
          providerName: 'offer1',
          externalOfferId: '123',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: 'Offer 2',
          slug: 'offer2-456',
          description: 'Description 2',
          requirements: 'Requirements 2',
          thumbnail: 'https://example.com/img2.jpg',
          isDesktop: 0,
          isAndroid: 1,
          isIos: 0,
          offerUrlTemplate: 'https://example.com/offer2',
          providerName: 'offer2',
          externalOfferId: '456',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      offerRepository.findAll.mockResolvedValue(mockOffers);

      const result = await controller.getAllOffers();

      expect(offerRepository.findAll).toHaveBeenCalledTimes(1);
      expect(offerRepository.findByProvider).not.toHaveBeenCalled();
      expect(result).toEqual({
        success: true,
        count: 2,
        offers: mockOffers,
      });
    });

    it('should return offers filtered by provider when provider query param is provided', async () => {
      const providerName = 'offer1';
      const mockOffers: Offer[] = [
        {
          id: 1,
          name: 'Offer 1',
          slug: 'offer1-123',
          description: 'Description 1',
          requirements: 'Requirements 1',
          thumbnail: 'https://example.com/img1.jpg',
          isDesktop: 1,
          isAndroid: 0,
          isIos: 1,
          offerUrlTemplate: 'https://example.com/offer1',
          providerName: 'offer1',
          externalOfferId: '123',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      offerRepository.findByProvider.mockResolvedValue(mockOffers);

      const result = await controller.getAllOffers(providerName);

      expect(offerRepository.findByProvider).toHaveBeenCalledWith(providerName);
      expect(offerRepository.findByProvider).toHaveBeenCalledTimes(1);
      expect(offerRepository.findAll).not.toHaveBeenCalled();
      expect(result).toEqual({
        success: true,
        count: 1,
        offers: mockOffers,
      });
    });

    it('should return empty array when no offers found', async () => {
      offerRepository.findAll.mockResolvedValue([]);

      const result = await controller.getAllOffers();

      expect(result).toEqual({
        success: true,
        count: 0,
        offers: [],
      });
    });

    it('should return error message when repository throws error', async () => {
      const errorMessage = 'Database error';
      offerRepository.findAll.mockRejectedValue(new Error(errorMessage));

      const result = await controller.getAllOffers();

      expect(result).toEqual({
        success: false,
        message: errorMessage,
      });
    });
  });
});


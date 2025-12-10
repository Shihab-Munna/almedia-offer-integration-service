import { Test, TestingModule } from "@nestjs/testing";
import { Logger } from "@nestjs/common";
import { OfferExtractionService } from "./offer-extraction.service";
import { OfferValidator } from "../validators/offer.validator";
import { OfferRepository } from "../repositories/offer.repository";
import { OfferProviderFactory } from "../providers/offer-provider.factory";
import { IOfferProvider } from "../providers/interfaces/offer-provider.interface";
import { Offer } from "../entities/offer.entity";

describe("OfferExtractionService", () => {
  let service: OfferExtractionService;
  let providerFactory: jest.Mocked<OfferProviderFactory>;
  let validator: jest.Mocked<OfferValidator>;
  let repository: jest.Mocked<OfferRepository>;
  let mockProvider: jest.Mocked<IOfferProvider>;

  beforeEach(async () => {
    mockProvider = {
      providerName: "offer1",
      extractOffers: jest.fn(),
      fetchOffers: jest.fn(),
      transformToOffers: jest.fn(),
    } as any;

    const mockProviderFactory = {
      getProvider: jest.fn().mockReturnValue(mockProvider),
      getAllProviders: jest.fn().mockReturnValue([mockProvider]),
      hasProvider: jest.fn(),
    };

    const mockValidator = {
      validate: jest.fn().mockReturnValue(true),
    };

    const mockRepository = {
      saveOffer: jest.fn(),
      saveOffers: jest.fn().mockResolvedValue([]),
      findByProviderAndExternalId: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OfferExtractionService,
        {
          provide: OfferProviderFactory,
          useValue: mockProviderFactory,
        },
        {
          provide: OfferValidator,
          useValue: mockValidator,
        },
        {
          provide: OfferRepository,
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<OfferExtractionService>(OfferExtractionService);
    providerFactory = module.get(OfferProviderFactory);
    validator = module.get(OfferValidator);
    repository = module.get(OfferRepository);

    // Suppress logger output during tests
    Logger.prototype.log = jest.fn();
    Logger.prototype.warn = jest.fn();
    Logger.prototype.error = jest.fn();
  });

  describe("extractOffersFromProvider", () => {
    it("should extract and save valid offers", async () => {
      const validOffer: Offer = {
        id: 1,
        name: "Test Offer",
        slug: "test-offer-123",
        description: "Test description",
        requirements: "Test requirements",
        thumbnail: "https://example.com/image.jpg",
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: "https://example.com/offer",
        providerName: "offer1",
        externalOfferId: "123",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockProvider.extractOffers.mockResolvedValue([validOffer]);
      validator.validate.mockReturnValue(true);

      const result = await service.extractOffersFromProvider("offer1");

      expect(result.saved).toBe(1);
      expect(result.skipped).toBe(0);
      expect(repository.saveOffers).toHaveBeenCalledWith([validOffer]);
    });

    it("should skip invalid offers", async () => {
      const invalidOffer: Offer = {
        id: 1,
        name: "",
        slug: "test-offer-123",
        description: "Test description",
        requirements: "Test requirements",
        thumbnail: "https://example.com/image.jpg",
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: "https://example.com/offer",
        providerName: "offer1",
        externalOfferId: "123",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockProvider.extractOffers.mockResolvedValue([invalidOffer]);
      validator.validate.mockReturnValue(false);

      const result = await service.extractOffersFromProvider("offer1");

      expect(result.saved).toBe(0);
      expect(result.skipped).toBe(1);
      expect(repository.saveOffers).not.toHaveBeenCalled();
    });

    it("should handle mixed valid and invalid offers", async () => {
      const validOffer: Offer = {
        id: 1,
        name: "Valid Offer",
        slug: "valid-offer-123",
        description: "Test description",
        requirements: "Test requirements",
        thumbnail: "https://example.com/image.jpg",
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: "https://example.com/offer",
        providerName: "offer1",
        externalOfferId: "123",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const invalidOffer: Offer = {
        id: 2,
        name: "",
        slug: "invalid-offer-456",
        description: "Test description",
        requirements: "Test requirements",
        thumbnail: "https://example.com/image.jpg",
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: "https://example.com/offer",
        providerName: "offer1",
        externalOfferId: "456",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockProvider.extractOffers.mockResolvedValue([validOffer, invalidOffer]);
      validator.validate.mockReturnValueOnce(true).mockReturnValueOnce(false);

      const result = await service.extractOffersFromProvider("offer1");

      expect(result.saved).toBe(1);
      expect(result.skipped).toBe(1);
      expect(repository.saveOffers).toHaveBeenCalledWith([validOffer]);
    });

    it("should throw error when provider not found", async () => {
      providerFactory.getProvider.mockImplementation(() => {
        throw new Error("Provider 'unknown' not found");
      });

      await expect(
        service.extractOffersFromProvider("unknown")
      ).rejects.toThrow("Provider 'unknown' not found");
    });
  });

  describe("extractOffersFromAllProviders", () => {
    it("should process all providers", async () => {
      const validOffer: Offer = {
        id: 1,
        name: "Test Offer",
        slug: "test-offer-123",
        description: "Test description",
        requirements: "Test requirements",
        thumbnail: "https://example.com/image.jpg",
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: "https://example.com/offer",
        providerName: "offer1",
        externalOfferId: "123",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockProvider.extractOffers.mockResolvedValue([validOffer]);
      validator.validate.mockReturnValue(true);

      const results = await service.extractOffersFromAllProviders();

      expect(results.size).toBe(1);
      expect(results.get("offer1")).toEqual({ saved: 1, skipped: 0 });
    });

    it("should handle errors from individual providers gracefully", async () => {
      mockProvider.extractOffers.mockRejectedValue(new Error("Network error"));

      const results = await service.extractOffersFromAllProviders();

      expect(results.size).toBe(1);
      expect(results.get("offer1")).toEqual({ saved: 0, skipped: 0 });
    });
  });

  describe("processProvider edge cases", () => {
    it("should handle validation errors gracefully", async () => {
      const offer: Offer = {
        id: 1,
        name: "Test Offer",
        slug: "test-offer-123",
        description: "Test description",
        requirements: "Test requirements",
        thumbnail: "https://example.com/image.jpg",
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: "https://example.com/offer",
        providerName: "offer1",
        externalOfferId: "123",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockProvider.extractOffers.mockResolvedValue([offer]);
      validator.validate.mockImplementation(() => {
        throw new Error("Validation error");
      });

      const result = await service.extractOffersFromProvider("offer1");

      expect(result.saved).toBe(0);
      expect(result.skipped).toBe(1);
      expect(repository.saveOffers).not.toHaveBeenCalled();
    });

    it("should handle case when no valid offers are found", async () => {
      const invalidOffer: Offer = {
        id: 1,
        name: "",
        slug: "test-offer-123",
        description: "Test description",
        requirements: "Test requirements",
        thumbnail: "https://example.com/image.jpg",
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: "https://example.com/offer",
        providerName: "offer1",
        externalOfferId: "123",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockProvider.extractOffers.mockResolvedValue([invalidOffer]);
      validator.validate.mockReturnValue(false);

      const result = await service.extractOffersFromProvider("offer1");

      expect(result.saved).toBe(0);
      expect(result.skipped).toBe(1);
      expect(repository.saveOffers).not.toHaveBeenCalled();
    });

    it("should handle empty offers array from provider", async () => {
      mockProvider.extractOffers.mockResolvedValue([]);

      const result = await service.extractOffersFromProvider("offer1");

      expect(result.saved).toBe(0);
      expect(result.skipped).toBe(0);
      expect(repository.saveOffers).not.toHaveBeenCalled();
    });

    it("should throw error when provider extraction fails", async () => {
      const errorMessage = "Provider API error";
      mockProvider.extractOffers.mockRejectedValue(new Error(errorMessage));

      await expect(service.extractOffersFromProvider("offer1")).rejects.toThrow(
        errorMessage
      );
      expect(repository.saveOffers).not.toHaveBeenCalled();
    });

    it("should handle repository save errors", async () => {
      const validOffer: Offer = {
        id: 1,
        name: "Test Offer",
        slug: "test-offer-123",
        description: "Test description",
        requirements: "Test requirements",
        thumbnail: "https://example.com/image.jpg",
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: "https://example.com/offer",
        providerName: "offer1",
        externalOfferId: "123",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockProvider.extractOffers.mockResolvedValue([validOffer]);
      validator.validate.mockReturnValue(true);
      repository.saveOffers.mockRejectedValue(new Error("Database error"));

      await expect(service.extractOffersFromProvider("offer1")).rejects.toThrow(
        "Database error"
      );
    });
  });
});

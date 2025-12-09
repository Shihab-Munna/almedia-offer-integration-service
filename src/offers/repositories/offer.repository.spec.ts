import { Repository } from "typeorm";
import { Offer } from "../entities/offer.entity";
import { OfferRepository } from "./offer.repository";

describe("OfferRepository", () => {
  let repository: OfferRepository;
  let typeOrmRepository: jest.Mocked<Repository<Offer>>;

  beforeEach(() => {
    typeOrmRepository = {
      save: jest.fn(),
      findOne: jest.fn(),
      findBy: jest.fn(),
      create: jest.fn(),
    } as any;

    repository = new OfferRepository(typeOrmRepository);
  });

  describe("saveOffer", () => {
    it("should save a valid offer", async () => {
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

      typeOrmRepository.save.mockResolvedValue(offer);

      const result = await repository.saveOffer(offer);

      expect(typeOrmRepository.save).toHaveBeenCalledWith(offer);
      expect(result).toEqual(offer);
    });

    it("should handle database errors", async () => {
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

      const error = new Error("Database error");
      typeOrmRepository.save.mockRejectedValue(error);

      await expect(repository.saveOffer(offer)).rejects.toThrow(
        "Database error"
      );
    });
  });

  describe("saveOffers", () => {
    it("should save multiple offers", async () => {
      const offers: Offer[] = [
        {
          id: 1,
          name: "Test Offer 1",
          slug: "test-offer-1",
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
        },
        {
          id: 2,
          name: "Test Offer 2",
          slug: "test-offer-2",
          description: "Test description",
          requirements: "Test requirements",
          thumbnail: "https://example.com/image2.jpg",
          isDesktop: 0,
          isAndroid: 1,
          isIos: 0,
          offerUrlTemplate: "https://example.com/offer2",
          providerName: "offer1",
          externalOfferId: "124",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      (typeOrmRepository.save as jest.Mock).mockResolvedValue(offers);

      const result = await repository.saveOffers(offers);

      expect(typeOrmRepository.save).toHaveBeenCalledWith(offers);
      expect(result).toEqual(offers);
    });
  });

  describe("findByProviderAndExternalId", () => {
    it("should find offer by provider and external id", async () => {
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

      typeOrmRepository.findOne.mockResolvedValue(offer);

      const result = await repository.findByProviderAndExternalId(
        "offer1",
        "123"
      );

      expect(typeOrmRepository.findOne).toHaveBeenCalledWith({
        where: { providerName: "offer1", externalOfferId: "123" },
      });
      expect(result).toEqual(offer);
    });
  });
});

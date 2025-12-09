import { Offer } from '../entities/offer.entity';
import { OfferValidator } from './offer.validator';

describe('OfferValidator', () => {
  let validator: OfferValidator;

  beforeEach(() => {
    validator = new OfferValidator();
  });

  describe('validate', () => {
    it('should return true for valid offer', () => {
      const offer: Offer = {
        id: 1,
        name: 'Test Offer',
        slug: 'test-offer-123',
        description: 'Test description',
        requirements: 'Test requirements',
        thumbnail: 'https://example.com/image.jpg',
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: 'https://example.com/offer',
        providerName: 'offer1',
        externalOfferId: '123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(validator.validate(offer)).toBe(true);
    });

    it('should return false when name is empty', () => {
      const offer: Offer = {
        id: 1,
        name: '',
        slug: 'test-offer-123',
        description: 'Test description',
        requirements: 'Test requirements',
        thumbnail: 'https://example.com/image.jpg',
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: 'https://example.com/offer',
        providerName: 'offer1',
        externalOfferId: '123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(validator.validate(offer)).toBe(false);
    });

    it('should return false when slug is empty', () => {
      const offer: Offer = {
        id: 1,
        name: 'Test Offer',
        slug: '',
        description: 'Test description',
        requirements: 'Test requirements',
        thumbnail: 'https://example.com/image.jpg',
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: 'https://example.com/offer',
        providerName: 'offer1',
        externalOfferId: '123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(validator.validate(offer)).toBe(false);
    });

    it('should return false when description is empty', () => {
      const offer: Offer = {
        id: 1,
        name: 'Test Offer',
        slug: 'test-offer-123',
        description: '',
        requirements: 'Test requirements',
        thumbnail: 'https://example.com/image.jpg',
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: 'https://example.com/offer',
        providerName: 'offer1',
        externalOfferId: '123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(validator.validate(offer)).toBe(false);
    });

    it('should return false when requirements is empty', () => {
      const offer: Offer = {
        id: 1,
        name: 'Test Offer',
        slug: 'test-offer-123',
        description: 'Test description',
        requirements: '',
        thumbnail: 'https://example.com/image.jpg',
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: 'https://example.com/offer',
        providerName: 'offer1',
        externalOfferId: '123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(validator.validate(offer)).toBe(false);
    });

    it('should return false when thumbnail is not a valid URL', () => {
      const offer: Offer = {
        id: 1,
        name: 'Test Offer',
        slug: 'test-offer-123',
        description: 'Test description',
        requirements: 'Test requirements',
        thumbnail: 'not-a-url',
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: 'https://example.com/offer',
        providerName: 'offer1',
        externalOfferId: '123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(validator.validate(offer)).toBe(false);
    });

    it('should return false when offerUrlTemplate is not a valid URL', () => {
      const offer: Offer = {
        id: 1,
        name: 'Test Offer',
        slug: 'test-offer-123',
        description: 'Test description',
        requirements: 'Test requirements',
        thumbnail: 'https://example.com/image.jpg',
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: 'not-a-url',
        providerName: 'offer1',
        externalOfferId: '123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(validator.validate(offer)).toBe(false);
    });

    it('should return false when name exceeds 255 characters', () => {
      const offer: Offer = {
        id: 1,
        name: 'a'.repeat(256),
        slug: 'test-offer-123',
        description: 'Test description',
        requirements: 'Test requirements',
        thumbnail: 'https://example.com/image.jpg',
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: 'https://example.com/offer',
        providerName: 'offer1',
        externalOfferId: '123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(validator.validate(offer)).toBe(false);
    });

    it('should return false when slug exceeds 255 characters', () => {
      const offer: Offer = {
        id: 1,
        name: 'Test Offer',
        slug: 'a'.repeat(256),
        description: 'Test description',
        requirements: 'Test requirements',
        thumbnail: 'https://example.com/image.jpg',
        isDesktop: 1,
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: 'https://example.com/offer',
        providerName: 'offer1',
        externalOfferId: '123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(validator.validate(offer)).toBe(false);
    });

    it('should return false when platform flags are invalid', () => {
      const offer: Offer = {
        id: 1,
        name: 'Test Offer',
        slug: 'test-offer-123',
        description: 'Test description',
        requirements: 'Test requirements',
        thumbnail: 'https://example.com/image.jpg',
        isDesktop: 2, // Invalid: should be 0 or 1
        isAndroid: 0,
        isIos: 1,
        offerUrlTemplate: 'https://example.com/offer',
        providerName: 'offer1',
        externalOfferId: '123',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(validator.validate(offer)).toBe(false);
    });
  });
});


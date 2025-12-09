import { OfferProviderFactory } from './offer-provider.factory';
import { Offer1Provider } from './offer1/offer1.provider';
import { Offer2Provider } from './offer2/offer2.provider';
import { IOfferProvider } from './interfaces/offer-provider.interface';

describe('OfferProviderFactory', () => {
  let factory: OfferProviderFactory;
  let mockOffer1Provider: jest.Mocked<IOfferProvider>;
  let mockOffer2Provider: jest.Mocked<IOfferProvider>;

  beforeEach(() => {
    mockOffer1Provider = {
      providerName: 'offer1',
      fetchOffers: jest.fn(),
      transformToOffers: jest.fn(),
      extractOffers: jest.fn(),
    } as any;

    mockOffer2Provider = {
      providerName: 'offer2',
      fetchOffers: jest.fn(),
      transformToOffers: jest.fn(),
      extractOffers: jest.fn(),
    } as any;

    factory = new OfferProviderFactory(
      mockOffer1Provider as any,
      mockOffer2Provider as any,
    );
  });

  describe('getProvider', () => {
    it('should return offer1 provider', () => {
      const provider = factory.getProvider('offer1');
      expect(provider).toBe(mockOffer1Provider);
      expect(provider.providerName).toBe('offer1');
    });

    it('should return offer2 provider', () => {
      const provider = factory.getProvider('offer2');
      expect(provider).toBe(mockOffer2Provider);
      expect(provider.providerName).toBe('offer2');
    });

    it('should throw error for unknown provider', () => {
      expect(() => factory.getProvider('unknown')).toThrow("Provider 'unknown' not found");
    });
  });

  describe('getAllProviders', () => {
    it('should return all registered providers', () => {
      const providers = factory.getAllProviders();
      expect(providers).toHaveLength(2);
      expect(providers).toContain(mockOffer1Provider);
      expect(providers).toContain(mockOffer2Provider);
    });
  });

  describe('hasProvider', () => {
    it('should return true for existing provider', () => {
      expect(factory.hasProvider('offer1')).toBe(true);
      expect(factory.hasProvider('offer2')).toBe(true);
    });

    it('should return false for non-existing provider', () => {
      expect(factory.hasProvider('unknown')).toBe(false);
    });
  });
});


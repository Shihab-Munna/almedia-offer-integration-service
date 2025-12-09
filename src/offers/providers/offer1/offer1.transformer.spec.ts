import { Offer1Transformer } from './offer1.transformer';
import { Offer1ApiResponse } from '../interfaces/offer1-payload.interface';

describe('Offer1Transformer', () => {
  let transformer: Offer1Transformer;

  beforeEach(() => {
    transformer = new Offer1Transformer();
  });

  describe('transform', () => {
    it('should transform Offer1 payload to Offer entities', () => {
      const payload: Offer1ApiResponse = {
        query: {
          pubid: '1',
          appid: 1,
          country: '',
          platform: 'all',
        },
        response: {
          currency_name: 'Coins',
          offers_count: 1,
          offers: [
            {
              offer_id: '19524555',
              offer_name: 'MyGym - iOS',
              offer_desc: 'Play and reach level 23 within 14 days.',
              call_to_action: 'Play and reach level 23 within 14 days.',
              disclaimer: 'This offer rewards within 24 hours. New users only.',
              offer_url: 'https://some.url',
              offer_url_easy: 'https://some.url',
              payout: 10.675,
              payout_type: 'cpe',
              amount: 8873,
              image_url: 'https://some.url/image.jpg',
              image_url_220x124: 'https://some.url/image220.jpg',
              countries: ['NZ'],
              platform: 'mobile',
              device: 'iphone_ipad',
              category: { '9': 'Mobile Apps' },
              last_modified: 1645095666,
              preview_url: 'https://some.url',
              package_id: 'idnumbers',
              verticals: [
                { vertical_id: '4', vertical_name: 'Lifestyle' },
                { vertical_id: '11', vertical_name: 'Health' },
              ],
            },
          ],
        },
      };

      const result = transformer.transform(payload);

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('MyGym - iOS');
      expect(result[0].slug).toBe('offer1-19524555');
      expect(result[0].description).toBe('Play and reach level 23 within 14 days.');
      expect(result[0].requirements).toBe('Play and reach level 23 within 14 days.');
      expect(result[0].thumbnail).toBe('https://some.url/image.jpg');
      expect(result[0].offerUrlTemplate).toBe('https://some.url');
      expect(result[0].providerName).toBe('offer1');
      expect(result[0].externalOfferId).toBe('19524555');
      expect(result[0].isDesktop).toBe(0);
      expect(result[0].isAndroid).toBe(0);
      expect(result[0].isIos).toBe(1);
    });

    it('should map desktop platform correctly', () => {
      const payload: Offer1ApiResponse = {
        query: { pubid: '1', appid: 1, country: '', platform: 'all' },
        response: {
          currency_name: 'Coins',
          offers_count: 1,
          offers: [
            {
              offer_id: '123',
              offer_name: 'Desktop Offer',
              offer_desc: 'Description',
              call_to_action: 'Requirements',
              offer_url: 'https://example.com',
              payout: 10,
              payout_type: 'cpe',
              amount: 1000,
              image_url: 'https://example.com/image.jpg',
              countries: ['US'],
              platform: 'desktop',
              device: '',
              last_modified: 1645095666,
            },
          ],
        },
      };

      const result = transformer.transform(payload);

      expect(result[0].isDesktop).toBe(1);
      expect(result[0].isAndroid).toBe(0);
      expect(result[0].isIos).toBe(0);
    });

    it('should map Android mobile platform correctly', () => {
      const payload: Offer1ApiResponse = {
        query: { pubid: '1', appid: 1, country: '', platform: 'all' },
        response: {
          currency_name: 'Coins',
          offers_count: 1,
          offers: [
            {
              offer_id: '123',
              offer_name: 'Android Offer',
              offer_desc: 'Description',
              call_to_action: 'Requirements',
              offer_url: 'https://example.com',
              payout: 10,
              payout_type: 'cpe',
              amount: 1000,
              image_url: 'https://example.com/image.jpg',
              countries: ['US'],
              platform: 'mobile',
              device: 'android',
              last_modified: 1645095666,
            },
          ],
        },
      };

      const result = transformer.transform(payload);

      expect(result[0].isDesktop).toBe(0);
      expect(result[0].isAndroid).toBe(1);
      expect(result[0].isIos).toBe(0);
    });

    it('should return empty array when payload is invalid', () => {
      const payload = {} as Offer1ApiResponse;
      const result = transformer.transform(payload);
      expect(result).toEqual([]);
    });

    it('should return empty array when offers array is missing', () => {
      const payload: Offer1ApiResponse = {
        query: { pubid: '1', appid: 1, country: '', platform: 'all' },
        response: {
          currency_name: 'Coins',
          offers_count: 0,
        } as any,
      };
      const result = transformer.transform(payload);
      expect(result).toEqual([]);
    });
  });
});


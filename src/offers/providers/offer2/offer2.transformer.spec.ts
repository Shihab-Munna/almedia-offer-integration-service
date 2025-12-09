import { Offer2Transformer } from './offer2.transformer';
import { Offer2ApiResponse } from '../interfaces/offer2-payload.interface';

describe('Offer2Transformer', () => {
  let transformer: Offer2Transformer;

  beforeEach(() => {
    transformer = new Offer2Transformer();
  });

  describe('transform', () => {
    it('should transform Offer2 payload to Offer entities', () => {
      const payload: Offer2ApiResponse = {
        status: 'success',
        data: {
          '15828': {
            Offer: {
              campaign_id: 15828,
              store_id: null,
              tracking_type: 'CPA',
              campaign_vertical: 'professional_finance',
              currency_name_singular: 'coin',
              currency_name_plural: 'coins',
              network_epc: '4.8359',
              icon: 'https://some.url/icon.jpg',
              name: 'Sofi',
              tracking_url: 'https://some.url/tracking',
              instructions:
                'Register with VALID personal information, Make a minimum deposit of $50,Redeem your points! *New Users Only!',
              disclaimer: null,
              description: 'SoFi is a one-stop shop for your finances, designed to help you Get Your Money Right.',
              short_description: 'Make a Deposit to Earn!',
              offer_sticker_text_1: 'RECOMMENDED',
              offer_sticker_text_2: null,
              offer_sticker_text_3: null,
              offer_sticker_color_1: 'D100BC',
              offer_sticker_color_2: 'FFFFFF',
              offer_sticker_color_3: 'FFFFFF',
              sort_order_setting: null,
              category_1: 'free',
              category_2: null,
              amount: 53550,
              payout_usd: 69.25,
              start_datetime: '2022-04-19 11:58:30',
              end_datetime: '2042-04-19 04:59:00',
              is_multi_reward: false,
            },
            Country: {
              include: {
                US: {
                  id: 243,
                  code: 'US',
                  name: 'United States',
                },
              },
              exclude: [],
            },
            State: {
              include: [],
              exclude: [],
            },
            City: {
              include: [],
              exclude: [],
            },
            Connection_Type: {
              cellular: true,
              wifi: true,
            },
            Device: {
              include: [],
              exclude: [],
            },
            OS: {
              android: false,
              ios: true,
              web: true,
              min_ios: null,
              max_ios: null,
              min_android: null,
              max_android: null,
            },
          },
        },
      };

      const result = transformer.transform(payload);

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Sofi');
      expect(result[0].slug).toBe('offer2-15828');
      expect(result[0].description).toBe(
        'SoFi is a one-stop shop for your finances, designed to help you Get Your Money Right.',
      );
      expect(result[0].requirements).toBe(
        'Register with VALID personal information, Make a minimum deposit of $50,Redeem your points! *New Users Only!',
      );
      expect(result[0].thumbnail).toBe('https://some.url/icon.jpg');
      expect(result[0].offerUrlTemplate).toBe('https://some.url/tracking');
      expect(result[0].providerName).toBe('offer2');
      expect(result[0].externalOfferId).toBe('15828');
      expect(result[0].isDesktop).toBe(1);
      expect(result[0].isAndroid).toBe(0);
      expect(result[0].isIos).toBe(1);
    });

    it('should handle multiple campaigns', () => {
      const payload: Offer2ApiResponse = {
        status: 'success',
        data: {
          '15828': {
            Offer: {
              campaign_id: 15828,
              store_id: null,
              tracking_type: 'CPA',
              campaign_vertical: 'professional_finance',
              currency_name_singular: 'coin',
              currency_name_plural: 'coins',
              network_epc: '4.8359',
              icon: 'https://some.url/icon.jpg',
              name: 'Sofi',
              tracking_url: 'https://some.url/tracking',
              instructions: 'Instructions',
              description: 'Description',
              amount: 53550,
              payout_usd: 69.25,
              start_datetime: '2022-04-19 11:58:30',
              end_datetime: '2042-04-19 04:59:00',
              is_multi_reward: false,
            },
            OS: {
              android: true,
              ios: false,
              web: false,
            },
            Country: { include: {}, exclude: [] },
            State: { include: [], exclude: [] },
            City: { include: [], exclude: [] },
            Connection_Type: { cellular: true, wifi: true },
            Device: { include: [], exclude: [] },
          },
          '15829': {
            Offer: {
              campaign_id: 15829,
              store_id: null,
              tracking_type: 'CPA',
              campaign_vertical: 'professional_finance',
              currency_name_singular: 'coin',
              currency_name_plural: 'coins',
              network_epc: '4.8359',
              icon: 'https://some.url/icon2.jpg',
              name: 'Another Offer',
              tracking_url: 'https://some.url/tracking2',
              instructions: 'Instructions 2',
              description: 'Description 2',
              amount: 53550,
              payout_usd: 69.25,
              start_datetime: '2022-04-19 11:58:30',
              end_datetime: '2042-04-19 04:59:00',
              is_multi_reward: false,
            },
            OS: {
              android: false,
              ios: true,
              web: true,
            },
            Country: { include: {}, exclude: [] },
            State: { include: [], exclude: [] },
            City: { include: [], exclude: [] },
            Connection_Type: { cellular: true, wifi: true },
            Device: { include: [], exclude: [] },
          },
        },
      };

      const result = transformer.transform(payload);

      expect(result).toHaveLength(2);
      expect(result[0].externalOfferId).toBe('15828');
      expect(result[1].externalOfferId).toBe('15829');
    });

    it('should return empty array when payload is invalid', () => {
      const payload = {} as Offer2ApiResponse;
      const result = transformer.transform(payload);
      expect(result).toEqual([]);
    });

    it('should return empty array when data is missing', () => {
      const payload: Offer2ApiResponse = {
        status: 'success',
        data: {},
      };
      const result = transformer.transform(payload);
      expect(result).toEqual([]);
    });

    it('should handle missing OS data', () => {
      const payload: Offer2ApiResponse = {
        status: 'success',
        data: {
          '15828': {
            Offer: {
              campaign_id: 15828,
              store_id: null,
              tracking_type: 'CPA',
              campaign_vertical: 'professional_finance',
              currency_name_singular: 'coin',
              currency_name_plural: 'coins',
              network_epc: '4.8359',
              icon: 'https://some.url/icon.jpg',
              name: 'Sofi',
              tracking_url: 'https://some.url/tracking',
              instructions: 'Instructions',
              description: 'Description',
              amount: 53550,
              payout_usd: 69.25,
              start_datetime: '2022-04-19 11:58:30',
              end_datetime: '2042-04-19 04:59:00',
              is_multi_reward: false,
            },
            Country: { include: {}, exclude: [] },
            State: { include: [], exclude: [] },
            City: { include: [], exclude: [] },
            Connection_Type: { cellular: true, wifi: true },
            Device: { include: [], exclude: [] },
          } as any,
        },
      };

      const result = transformer.transform(payload);

      expect(result).toHaveLength(1);
      expect(result[0].isDesktop).toBe(0);
      expect(result[0].isAndroid).toBe(0);
      expect(result[0].isIos).toBe(0);
    });
  });
});


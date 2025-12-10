import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { ScheduleModule } from '@nestjs/schedule';
import { DataSource } from 'typeorm';
import { Offer } from '../src/offers/entities/offer.entity';
import { OffersModule } from '../src/offers/offers.module';
import { OfferExtractionService } from '../src/offers/services/offer-extraction.service';
import { ExtractOffersJob } from '../src/offers/jobs/extract-offers.job';
import { OfferRepository } from '../src/offers/repositories/offer.repository';
import { Offer1Provider } from '../src/offers/providers/offer1/offer1.provider';
import { Offer2Provider } from '../src/offers/providers/offer2/offer2.provider';
import { HttpService } from '@nestjs/axios';
import { of } from 'rxjs';
import { Offer1ApiResponse } from '../src/offers/providers/interfaces/offer1-payload.interface';
import { Offer2ApiResponse } from '../src/offers/providers/interfaces/offer2-payload.interface';

describe('Offers E2E', () => {
  let app: TestingModule;
  let dataSource: DataSource;
  let extractionService: OfferExtractionService;
  let extractJob: ExtractOffersJob;
  let repository: OfferRepository;
  let httpService: HttpService;

  beforeAll(async () => {
    app = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          load: [
            () => ({
              OFFER1_URL: 'https://api.offer1.com/offers',
              OFFER2_URL: 'https://api.offer2.com/offers',
            }),
          ],
        }),
        TypeOrmModule.forRoot({
          type: 'better-sqlite3',
          database: ':memory:',
          entities: [Offer],
          synchronize: true, // Use synchronize for in-memory DB in tests
          logging: false,
        }),
        HttpModule,
        ScheduleModule.forRoot(),
        OffersModule,
      ],
    }).compile();

    dataSource = app.get<DataSource>(DataSource);
    extractionService = app.get<OfferExtractionService>(OfferExtractionService);
    extractJob = app.get<ExtractOffersJob>(ExtractOffersJob);
    repository = app.get<OfferRepository>(OfferRepository);
    httpService = app.get<HttpService>(HttpService);
  });

  afterAll(async () => {
    await dataSource.destroy();
    await app.close();
  });

  beforeEach(async () => {
    // Clear database before each test
    await dataSource.getRepository(Offer).clear();
  });

  describe('Full Extraction Flow', () => {
    it('should extract, validate, and save offers from Offer1 provider', async () => {
      // Mock HTTP response for Offer1
      const mockOffer1ApiResponse: Offer1ApiResponse = {
        query: {
          pubid: '1',
          appid: 1,
          country: '',
          platform: 'all',
        },
        response: {
          currency_name: 'Coins',
          offers_count: 2,
          offers: [
            {
              offer_id: '19524555',
              offer_name: 'MyGym - iOS',
              offer_desc: 'Play and reach level 23 within 14 days.',
              call_to_action: 'Play and reach level 23 within 14 days.',
              disclaimer: 'This offer rewards within 24 hours. New users only.',
              offer_url: 'https://example.com/offer1',
              payout: 10.675,
              payout_type: 'cpe',
              amount: 8873,
              image_url: 'https://example.com/image1.jpg',
              countries: ['NZ'],
              platform: 'mobile',
              device: 'iphone_ipad',
              last_modified: 1645095666,
            },
            {
              offer_id: '19524556',
              offer_name: 'Test Game - Android',
              offer_desc: 'Test description',
              call_to_action: 'Test requirements',
              offer_url: 'https://example.com/offer2',
              payout: 5.0,
              payout_type: 'cpe',
              amount: 5000,
              image_url: 'https://example.com/image2.jpg',
              countries: ['US'],
              platform: 'mobile',
              device: 'android',
              last_modified: 1645095666,
            },
          ],
        },
      };

      jest.spyOn(httpService, 'get').mockImplementation((url: string) => {
        if (url.includes('offer1')) {
          return of({ data: mockOffer1ApiResponse } as any);
        }
        return of({ data: { status: 'success', data: {} } } as any);
      });

      // Extract offers
      const result = await extractionService.extractOffersFromProvider('offer1');

      // Verify results
      expect(result.saved).toBe(2);
      expect(result.skipped).toBe(0);

      // Verify offers were saved to database
      const savedOffers = await repository.findByProviderAndExternalId('offer1', '19524555');
      expect(savedOffers).toBeDefined();
      expect(savedOffers?.name).toBe('MyGym - iOS');
      expect(savedOffers?.providerName).toBe('offer1');
      expect(savedOffers?.isIos).toBe(1);
      expect(savedOffers?.isAndroid).toBe(0);

      const savedOffers2 = await repository.findByProviderAndExternalId('offer1', '19524556');
      expect(savedOffers2).toBeDefined();
      expect(savedOffers2?.name).toBe('Test Game - Android');
      expect(savedOffers2?.isAndroid).toBe(1);
    });

    it('should extract, validate, and save offers from Offer2 provider', async () => {
      // Mock HTTP response for Offer2
      const mockOffer2ApiResponse: Offer2ApiResponse = {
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
              icon: 'https://example.com/icon.jpg',
              name: 'Sofi',
              tracking_url: 'https://example.com/tracking',
              instructions: 'Register and make a deposit.',
              description: 'SoFi is a one-stop shop for your finances.',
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

      jest.spyOn(httpService, 'get').mockImplementation((url: string) => {
        if (url.includes('offer2')) {
          return of({ data: mockOffer2ApiResponse } as any);
        }
        return of({ data: { query: {}, response: { offers: [] } } } as any);
      });

      // Extract offers
      const result = await extractionService.extractOffersFromProvider('offer2');

      // Verify results
      expect(result.saved).toBe(1);
      expect(result.skipped).toBe(0);

      // Verify offer was saved to database
      const savedOffer = await repository.findByProviderAndExternalId('offer2', '15828');
      expect(savedOffer).toBeDefined();
      expect(savedOffer?.name).toBe('Sofi');
      expect(savedOffer?.providerName).toBe('offer2');
      expect(savedOffer?.isIos).toBe(1);
      expect(savedOffer?.isDesktop).toBe(1);
      expect(savedOffer?.isAndroid).toBe(0);
    });

    it('should skip invalid offers and continue processing', async () => {
      // Mock HTTP response with valid and invalid offers
      const mockPayload: Offer1ApiResponse = {
        query: {
          pubid: '1',
          appid: 1,
          country: '',
          platform: 'all',
        },
        response: {
          currency_name: 'Coins',
          offers_count: 2,
          offers: [
            {
              offer_id: 'valid123',
              offer_name: 'Valid Offer',
              offer_desc: 'Valid description',
              call_to_action: 'Valid requirements',
              offer_url: 'https://example.com/valid',
              payout: 10,
              payout_type: 'cpe',
              amount: 1000,
              image_url: 'https://example.com/valid.jpg',
              countries: ['US'],
              platform: 'mobile',
              device: 'iphone_ipad',
              last_modified: 1645095666,
            },
            {
              offer_id: 'invalid123',
              offer_name: '', // Invalid: empty name
              offer_desc: 'Description',
              call_to_action: 'Requirements',
              offer_url: 'not-a-valid-url', // Invalid: not a URL
              payout: 10,
              payout_type: 'cpe',
              amount: 1000,
              image_url: 'https://example.com/image.jpg',
              countries: ['US'],
              platform: 'mobile',
              device: 'iphone_ipad',
              last_modified: 1645095666,
            },
          ],
        },
      };

      jest.spyOn(httpService, 'get').mockReturnValue(
        of({ data: mockPayload } as any),
      );

      // Extract offers
      const result = await extractionService.extractOffersFromProvider('offer1');

      // Verify: one saved, one skipped
      expect(result.saved).toBe(1);
      expect(result.skipped).toBe(1);

      // Verify only valid offer was saved
      const validOffer = await repository.findByProviderAndExternalId('offer1', 'valid123');
      expect(validOffer).toBeDefined();

      const invalidOffer = await repository.findByProviderAndExternalId('offer1', 'invalid123');
      expect(invalidOffer).toBeNull();
    });

    it('should extract offers from all providers', async () => {
      const mockOffer1ApiResponse: Offer1ApiResponse = {
        query: { pubid: '1', appid: 1, country: '', platform: 'all' },
        response: {
          currency_name: 'Coins',
          offers_count: 1,
          offers: [
            {
              offer_id: 'offer1-123',
              offer_name: 'Offer1 Test',
              offer_desc: 'Description',
              call_to_action: 'Requirements',
              offer_url: 'https://example.com/offer1',
              payout: 10,
              payout_type: 'cpe',
              amount: 1000,
              image_url: 'https://example.com/image1.jpg',
              countries: ['US'],
              platform: 'mobile',
              device: 'iphone_ipad',
              last_modified: 1645095666,
            },
          ],
        },
      };

      const mockOffer2ApiResponse: Offer2ApiResponse = {
        status: 'success',
        data: {
          'offer2-456': {
            Offer: {
              campaign_id: 456,
              store_id: null,
              tracking_type: 'CPA',
              campaign_vertical: 'test',
              currency_name_singular: 'coin',
              currency_name_plural: 'coins',
              network_epc: '1.0',
              icon: 'https://example.com/icon.jpg',
              name: 'Offer2 Test',
              tracking_url: 'https://example.com/offer2',
              instructions: 'Requirements',
              description: 'Description',
              amount: 1000,
              payout_usd: 10.0,
              start_datetime: '2022-04-19 11:58:30',
              end_datetime: '2042-04-19 04:59:00',
              is_multi_reward: false,
            },
            Country: { include: {}, exclude: [] },
            State: { include: [], exclude: [] },
            City: { include: [], exclude: [] },
            Connection_Type: { cellular: true, wifi: true },
            Device: { include: [], exclude: [] },
            OS: {
              android: true,
              ios: false,
              web: false,
            },
          },
        },
      };

      jest.spyOn(httpService, 'get').mockImplementation((url: string) => {
        if (url.includes('offer1')) {
          return of({ data: mockOffer1ApiResponse } as any);
        }
        if (url.includes('offer2')) {
          return of({ data: mockOffer2ApiResponse } as any);
        }
        return of({ data: {} } as any);
      });

      // Extract from all providers
      const results = await extractionService.extractOffersFromAllProviders();

      // Verify both providers were processed
      expect(results.has('offer1')).toBe(true);
      expect(results.has('offer2')).toBe(true);
      expect(results.get('offer1')?.saved).toBe(1);
      expect(results.get('offer2')?.saved).toBe(1);

      // Verify offers from both providers are in database
      const offer1 = await repository.findByProviderAndExternalId('offer1', 'offer1-123');
      const offer2 = await repository.findByProviderAndExternalId('offer2', '456');

      expect(offer1).toBeDefined();
      expect(offer2).toBeDefined();
      expect(offer1?.providerName).toBe('offer1');
      expect(offer2?.providerName).toBe('offer2');
    });

    it('should handle job execution', async () => {
      const mockOffer1ApiResponse: Offer1ApiResponse = {
        query: { pubid: '1', appid: 1, country: '', platform: 'all' },
        response: {
          currency_name: 'Coins',
          offers_count: 1,
          offers: [
            {
              offer_id: 'job-test-123',
              offer_name: 'Job Test Offer',
              offer_desc: 'Description',
              call_to_action: 'Requirements',
              offer_url: 'https://example.com/job-test',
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

      jest.spyOn(httpService, 'get').mockReturnValue(
        of({ data: mockOffer1ApiResponse } as any),
      );

      // Execute job
      await extractJob.extractFromProvider('offer1');

      // Verify offer was saved via job execution
      const savedOffer = await repository.findByProviderAndExternalId('offer1', 'job-test-123');
      expect(savedOffer).toBeDefined();
      expect(savedOffer?.name).toBe('Job Test Offer');
    });
  });
});


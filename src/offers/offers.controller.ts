import { Controller, Get, Post, Param, Query } from '@nestjs/common';
import { ExtractOffersJob } from './jobs/extract-offers.job';
import { OfferRepository } from './repositories/offer.repository';
import { Offer } from './entities/offer.entity';

@Controller('offers')
export class OffersController {
  constructor(
    private readonly extractOffersJob: ExtractOffersJob,
    private readonly offerRepository: OfferRepository,
  ) {}

  /**
   * Trigger extraction for all providers
   * GET /offers/extract
   */
  @Get('extract')
  async extractAll() {
    try {
      await this.extractOffersJob.extractAll();
      return {
        success: true,
        message: 'Extraction job completed successfully',
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  /**
   * Trigger extraction for a specific provider
   * GET /offers/extract/:providerName
   */
  @Get('extract/:providerName')
  async extractFromProvider(@Param('providerName') providerName: string) {
    try {
      const result = await this.extractOffersJob.extractFromProvider(providerName);
      return {
        success: true,
        message: `Extraction completed for provider: ${providerName}`,
        result,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }

  /**
   * Get all offers
   * GET /offers
   */
  @Get()
  async getAllOffers(@Query('provider') provider?: string) {
    try {
      let offers: Offer[];
      if (provider) {
        offers = await this.offerRepository.findByProvider(provider);
      } else {
        offers = await this.offerRepository.findAll();
      }
      return {
        success: true,
        count: offers.length,
        offers,
      };
    } catch (error) {
      return {
        success: false,
        message: error.message,
      };
    }
  }
}


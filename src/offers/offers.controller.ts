import { Controller, Get, Post, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ExtractOffersJob } from './jobs/extract-offers.job';
import { OfferRepository } from './repositories/offer.repository';
import { Offer } from './entities/offer.entity';

@ApiTags('offers')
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
  @ApiOperation({ summary: 'Trigger extraction for all providers' })
  @ApiResponse({ status: 200, description: 'Extraction job completed successfully' })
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
  @ApiOperation({ summary: 'Trigger extraction for a specific provider' })
  @ApiParam({ name: 'providerName', description: 'Name of the provider (e.g., offer1, offer2)' })
  @ApiResponse({ status: 200, description: 'Extraction completed for the specified provider' })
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
  @ApiOperation({ summary: 'Get all offers' })
  @ApiQuery({ name: 'provider', required: false, description: 'Filter offers by provider name' })
  @ApiResponse({ status: 200, description: 'List of offers retrieved successfully' })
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


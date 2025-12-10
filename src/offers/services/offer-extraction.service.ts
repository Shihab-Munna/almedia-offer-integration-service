import { Injectable, Logger } from '@nestjs/common';
import { Offer } from '../entities/offer.entity';
import { OfferValidator } from '../validators/offer.validator';
import { OfferRepository } from '../repositories/offer.repository';
import { OfferProviderFactory } from '../providers/offer-provider.factory';
import { IOfferProvider } from '../providers/interfaces/offer-provider.interface';

@Injectable()
export class OfferExtractionService {
  private readonly logger = new Logger(OfferExtractionService.name);

  constructor(
    private readonly providerFactory: OfferProviderFactory,
    private readonly validator: OfferValidator,
    private readonly repository: OfferRepository,
  ) {}

  /**
   * Extract offers from a specific provider
   */
  async extractOffersFromProvider(providerName: string): Promise<{ saved: number; skipped: number }> {
    const provider = this.providerFactory.getProvider(providerName);
    return this.processProvider(provider);
  }

  /**
   * Extract offers from all registered providers
   */
  async extractOffersFromAllProviders(): Promise<Map<string, { saved: number; skipped: number }>> {
    const providers = this.providerFactory.getAllProviders();
    const results = new Map<string, { saved: number; skipped: number }>();

    for (const provider of providers) {
      try {
        const result = await this.processProvider(provider);
        results.set(provider.providerName, result);
      } catch (error) {
        this.logger.error(
          `Failed to process provider ${provider.providerName}: ${error.message}`,
          error.stack,
        );
        results.set(provider.providerName, { saved: 0, skipped: 0 });
      }
    }

    return results;
  }

  /**
   * Process a single provider: fetch, transform, validate, and save offers
   */
  private async processProvider(provider: IOfferProvider): Promise<{ saved: number; skipped: number }> {
    let saved = 0;
    let skipped = 0;

    try {
      const offers = await provider.extractOffers();
      this.logger.log(
        `Provider ${provider.providerName} extracted ${offers.length} offers`,
      );

      const validOffers: Offer[] = [];

      for (const offer of offers) {
        try {
          if (this.validator.validate(offer)) {
            validOffers.push(offer);
          } else {
            skipped++;
            this.logger.warn(
              `Skipping invalid offer from ${provider.providerName}: ${offer.name || 'Unknown'} (slug: ${offer.slug})`,
            );
          }
        } catch (error) {
          skipped++;
          this.logger.warn(
            `Error validating offer from ${provider.providerName}: ${error.message}`,
          );
        }
      }

      if (validOffers.length > 0) {
        await this.repository.saveOffers(validOffers);
        saved = validOffers.length;
        this.logger.log(
          `Provider ${provider.providerName}: Saved ${saved} offers, skipped ${skipped} offers`,
        );
      } else {
        this.logger.warn(`Provider ${provider.providerName}: No valid offers to save`);
      }
    } catch (error) {
      this.logger.error(
        `Error processing provider ${provider.providerName}: ${error.message}`,
        error.stack,
      );
      throw error;
    }

    return { saved, skipped };
  }
}


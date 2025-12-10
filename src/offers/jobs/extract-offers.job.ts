import { Injectable, Logger } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { OfferExtractionService } from "../services/offer-extraction.service";

@Injectable()
export class ExtractOffersJob {
  private readonly logger = new Logger(ExtractOffersJob.name);

  constructor(private readonly extractionService: OfferExtractionService) {}

  /**
   * Run the extraction job for all providers
   * Runs daily at 2 AM by default
   */
  @Cron(CronExpression.EVERY_DAY_AT_2AM)
  async handleCron() {
    this.logger.log("Starting offer extraction job for all providers");

    try {
      const results =
        await this.extractionService.extractOffersFromAllProviders();

      let totalSaved = 0;
      let totalSkipped = 0;

      results.forEach((result, providerName) => {
        totalSaved += result.saved;
        totalSkipped += result.skipped;
        this.logger.log(
          `Provider ${providerName}: Saved ${result.saved}, Skipped ${result.skipped}`
        );
      });

      this.logger.log(
        `Offer extraction job completed. Total: Saved ${totalSaved}, Skipped ${totalSkipped}`
      );
    } catch (error) {
      this.logger.error(
        `Offer extraction job failed: ${error.message}`,
        error.stack
      );
      throw error;
    }
  }

  /**
   * Manual trigger for extraction (can be called via API or CLI)
   */
  async extractAll() {
    return this.handleCron();
  }

  /**
   * Extract offers from a specific provider
   */
  async extractFromProvider(providerName: string) {
    this.logger.log(`Starting offer extraction for provider: ${providerName}`);

    try {
      const result = await this.extractionService.extractOffersFromProvider(
        providerName
      );
      this.logger.log(
        `Provider ${providerName}: Saved ${result.saved}, Skipped ${result.skipped}`
      );
      return result;
    } catch (error) {
      this.logger.error(
        `Failed to extract offers from ${providerName}: ${error.message}`,
        error.stack
      );
      throw error;
    }
  }
}

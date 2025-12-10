import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { ExtractOffersJob } from '../offers/jobs/extract-offers.job';

async function runExtraction() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const extractOffersJob = app.get(ExtractOffersJob);

  console.log('🚀 Starting manual offer extraction...\n');

  try {
    // Check if provider name is provided as argument
    const providerName = process.argv[2];

    if (providerName) {
      console.log(`📦 Extracting from provider: ${providerName}`);
      const result = await extractOffersJob.extractFromProvider(providerName);
      console.log(`\n✅ Extraction completed!`);
      console.log(`   Saved: ${result.saved}`);
      console.log(`   Skipped: ${result.skipped}`);
    } else {
      console.log('📦 Extracting from all providers...');
      await extractOffersJob.extractAll();
      console.log(`\n✅ Extraction completed!`);
    }
  } catch (error) {
    console.error('❌ Extraction failed:', error.message);
    process.exit(1);
  } finally {
    await app.close();
  }
}

runExtraction();


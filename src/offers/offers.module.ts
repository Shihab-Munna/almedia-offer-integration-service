import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { Offer } from './entities/offer.entity';
import { OfferRepository } from './repositories/offer.repository';
import { OfferValidator } from './validators/offer.validator';
import { Offer1Transformer } from './providers/offer1/offer1.transformer';
import { Offer1Provider } from './providers/offer1/offer1.provider';
import { Offer2Transformer } from './providers/offer2/offer2.transformer';
import { Offer2Provider } from './providers/offer2/offer2.provider';
import { OfferProviderFactory } from './providers/offer-provider.factory';
import { OfferExtractionService } from './services/offer-extraction.service';
import { ExtractOffersJob } from './jobs/extract-offers.job';
import { OffersController } from './offers.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Offer]),
    HttpModule,
    ScheduleModule.forRoot(),
  ],
  controllers: [OffersController],
  providers: [
    OfferRepository,
    OfferValidator,
    Offer1Transformer,
    Offer1Provider,
    Offer2Transformer,
    Offer2Provider,
    OfferProviderFactory,
    OfferExtractionService,
    ExtractOffersJob,
  ],
  exports: [OfferRepository, OfferExtractionService, ExtractOffersJob],
})
export class OffersModule {}

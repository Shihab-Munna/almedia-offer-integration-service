import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { IOfferProvider } from '../interfaces/offer-provider.interface';
import { Offer } from '../../entities/offer.entity';
import { Offer1ApiResponse } from '../interfaces/offer1-payload.interface';
import { Offer1Transformer } from './offer1.transformer';

@Injectable()
export class Offer1Provider implements IOfferProvider {
  readonly providerName = 'offer1';
  private readonly apiUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
    private readonly transformer: Offer1Transformer,
  ) {
    this.apiUrl = this.configService.get<string>('OFFER1_URL', '');
  }

  async fetchOffers(): Promise<Offer1ApiResponse> {
    if (!this.apiUrl) {
      throw new Error('OFFER1_URL is not configured');
    }

    const response = await firstValueFrom(this.httpService.get<Offer1ApiResponse>(this.apiUrl));
    return response.data;
  }

  transformToOffers(rawData: Offer1ApiResponse): Offer[] {
    return this.transformer.transform(rawData);
  }

  async extractOffers(): Promise<Offer[]> {
    const payload = await this.fetchOffers();
    return this.transformToOffers(payload);
  }
}


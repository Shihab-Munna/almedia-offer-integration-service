import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { IOfferProvider } from '../interfaces/offer-provider.interface';
import { Offer } from '../../entities/offer.entity';
import { Offer2ApiResponse } from '../interfaces/offer2-payload.interface';
import { Offer2Transformer } from './offer2.transformer';

@Injectable()
export class Offer2Provider implements IOfferProvider {
  readonly providerName = 'offer2';
  private readonly apiUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
    private readonly transformer: Offer2Transformer,
  ) {
    this.apiUrl = this.configService.get<string>('OFFER2_URL', '');
  }

  async fetchOffers(): Promise<Offer2ApiResponse> {
    if (!this.apiUrl) {
      throw new Error('OFFER2_URL is not configured');
    }

    const response = await firstValueFrom(this.httpService.get<Offer2ApiResponse>(this.apiUrl));
    return response.data;
  }

  transformToOffers(rawData: Offer2ApiResponse): Offer[] {
    return this.transformer.transform(rawData);
  }

  async extractOffers(): Promise<Offer[]> {
    const payload = await this.fetchOffers();
    return this.transformToOffers(payload);
  }
}


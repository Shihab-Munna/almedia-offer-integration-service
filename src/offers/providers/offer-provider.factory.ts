import { Injectable } from '@nestjs/common';
import { IOfferProvider } from './interfaces/offer-provider.interface';
import { Offer1Provider } from './offer1/offer1.provider';
import { Offer2Provider } from './offer2/offer2.provider';

@Injectable()
export class OfferProviderFactory {
  private readonly providers: Map<string, IOfferProvider> = new Map();

  constructor(
    private readonly offer1Provider: Offer1Provider,
    private readonly offer2Provider: Offer2Provider,
  ) {
    this.registerProvider('offer1', offer1Provider);
    this.registerProvider('offer2', offer2Provider);
  }

  // get provider by name
  getProvider(providerName: string): IOfferProvider {
    const provider = this.providers.get(providerName);
    if (!provider) {
      throw new Error(`Provider '${providerName}' not found`);
    }
    return provider;
  }

  // get all registered providers
  getAllProviders(): IOfferProvider[] {
    return Array.from(this.providers.values());
  }

  // register a new provider
  private registerProvider(name: string, provider: IOfferProvider): void {
    this.providers.set(name, provider);
  }

  // check if provider exists
  hasProvider(providerName: string): boolean {
    return this.providers.has(providerName);
  }
}


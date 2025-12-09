import { Offer } from "../../entities/offer.entity";

export interface IOfferProvider {
  readonly providerName: string;

  // fetch offers from external API,
  fetchOffers(): Promise<any>;

  // transform raw provider data to Offer entities
  transformToOffers(rawData: any): Offer[];

  // extract and process offers from provider
  // returns array of valid Offer entities.
  extractOffers(): Promise<Offer[]>;
}

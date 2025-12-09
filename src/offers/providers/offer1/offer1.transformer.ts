import { Offer } from '../../entities/offer.entity';
import { Offer1ApiResponse, Offer1ApiOfferItem } from '../interfaces/offer1-payload.interface';
import { SlugUtil } from '../../utils/slug.util';

export class Offer1Transformer {
  /**
   * Transform Offer1 API response to Offer entities
   */
  transform(payload: Offer1ApiResponse): Offer[] {
    if (!payload?.response?.offers || !Array.isArray(payload.response.offers)) {
      return [];
    }

    return payload.response.offers.map((offerItem: Offer1ApiOfferItem) => this.transformOffer(offerItem));
  }

  private transformOffer(rawOffer: Offer1ApiOfferItem): Offer {
    const offer = new Offer();
    offer.name = rawOffer.offer_name;
    offer.slug = SlugUtil.generateSlug('offer1', rawOffer.offer_id);
    offer.description = rawOffer.offer_desc || '';
    offer.requirements = rawOffer.call_to_action || '';
    offer.thumbnail = rawOffer.image_url;
    offer.offerUrlTemplate = rawOffer.offer_url;
    offer.providerName = 'offer1';
    offer.externalOfferId = rawOffer.offer_id;

    // Map platform and device to isDesktop, isAndroid, isIos
    const { isDesktop, isAndroid, isIos } = this.mapPlatformAndDevice(
      rawOffer.platform,
      rawOffer.device,
    );

    offer.isDesktop = isDesktop;
    offer.isAndroid = isAndroid;
    offer.isIos = isIos;

    return offer;
  }

  private mapPlatformAndDevice(
    platform: string,
    device: string,
  ): { isDesktop: number; isAndroid: number; isIos: number } {
    const isDesktop = platform === 'desktop' ? 1 : 0;
    const isIos = platform === 'mobile' && device === 'iphone_ipad' ? 1 : 0;
    const isAndroid = platform === 'mobile' && device !== 'iphone_ipad' ? 1 : 0;

    return { isDesktop, isAndroid, isIos };
  }
}


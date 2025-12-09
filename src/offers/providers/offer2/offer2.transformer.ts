import { Offer } from '../../entities/offer.entity';
import { Offer2ApiResponse, Offer2ApiCampaignData } from '../interfaces/offer2-payload.interface';
import { SlugUtil } from '../../utils/slug.util';

export class Offer2Transformer {
  /**
   * Transform Offer2 API response to Offer entities
   */
  transform(payload: Offer2ApiResponse): Offer[] {
    if (!payload?.data || typeof payload.data !== 'object') {
      return [];
    }

    const offers: Offer[] = [];

    // Iterate through all campaign IDs in the data object
    for (const campaignId in payload.data) {
      const campaignData = payload.data[campaignId];
      if (campaignData?.Offer) {
        offers.push(this.transformOffer(campaignData));
      }
    }

    return offers;
  }

  private transformOffer(campaignData: Offer2ApiCampaignData): Offer {
    const rawOffer = campaignData.Offer;
    const offer = new Offer();

    offer.name = rawOffer.name;
    offer.slug = SlugUtil.generateSlug('offer2', rawOffer.campaign_id.toString());
    offer.description = rawOffer.description || '';
    offer.requirements = rawOffer.instructions || '';
    offer.thumbnail = rawOffer.icon;
    offer.offerUrlTemplate = rawOffer.tracking_url;
    offer.providerName = 'offer2';
    offer.externalOfferId = rawOffer.campaign_id.toString();

    // Map OS flags to isDesktop, isAndroid, isIos
    const os = campaignData.OS;
    if (os) {
      offer.isDesktop = os.web ? 1 : 0;
      offer.isAndroid = os.android ? 1 : 0;
      offer.isIos = os.ios ? 1 : 0;
    } else {
      offer.isDesktop = 0;
      offer.isAndroid = 0;
      offer.isIos = 0;
    }

    return offer;
  }
}


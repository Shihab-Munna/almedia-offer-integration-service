import { Offer } from "../entities/offer.entity";

export class OfferValidator {
  validate(offer: Offer): boolean {
    // Validate required fields
    if (!offer.name || offer.name.trim().length === 0) {
      return false;
    }

    if (!offer.slug || offer.slug.trim().length === 0) {
      return false;
    }

    if (!offer.description || offer.description.trim().length === 0) {
      return false;
    }

    if (!offer.requirements || offer.requirements.trim().length === 0) {
      return false;
    }

    if (offer.name.length > 255) {
      return false;
    }

    if (offer.slug.length > 255) {
      return false;
    }

    if (!this.isValidUrl(offer.thumbnail)) {
      return false;
    }

    if (!this.isValidUrl(offer.offerUrlTemplate)) {
      return false;
    }

    // Validate platform flags (should be 0 or 1)
    if (![0, 1].includes(offer.isDesktop)) {
      return false;
    }

    if (![0, 1].includes(offer.isAndroid)) {
      return false;
    }

    if (![0, 1].includes(offer.isIos)) {
      return false;
    }

    return true;
  }

  private isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
}

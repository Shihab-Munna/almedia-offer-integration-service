export class SlugUtil {
  /**
   * Generate a slug from provider name and external offer ID
   */
  static generateSlug(providerName: string, externalOfferId: string): string {
    return `${providerName}-${externalOfferId}`.toLowerCase().replace(/[^a-z0-9-]/g, '-');
  }
}


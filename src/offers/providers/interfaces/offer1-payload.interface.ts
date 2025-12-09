/**
 * Query metadata included in the API response
 */
export interface Offer1ApiQueryMetadata {
  pubid: string;
  appid: number;
  country: string;
  platform: string;
}

/**
 * Single offer item from Offer1 API response
 */
export interface Offer1ApiOfferItem {
  offer_id: string;
  offer_name: string;
  offer_desc: string;
  call_to_action: string;
  disclaimer?: string;
  offer_url: string;
  offer_url_easy?: string;
  payout: number;
  payout_type: string;
  amount: number;
  image_url: string;
  image_url_220x124?: string;
  countries: string[];
  platform: 'desktop' | 'mobile';
  device: string;
  category?: Record<string, string>;
  last_modified?: number;
  preview_url?: string;
  package_id?: string;
  verticals?: Array<{
    vertical_id: string;
    vertical_name: string;
  }>;
}

/**
 * Response body from Offer1 API containing offers array
 */
export interface Offer1ApiResponseBody {
  currency_name: string;
  offers_count: number;
  offers: Offer1ApiOfferItem[];
}

/**
 * Complete API response structure from Offer1 provider
 */
export interface Offer1ApiResponse {
  query: Offer1ApiQueryMetadata;
  response: Offer1ApiResponseBody;
}


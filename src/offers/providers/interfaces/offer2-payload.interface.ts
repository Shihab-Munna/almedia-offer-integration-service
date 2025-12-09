/**
 * Campaign/offer item from Offer2 API response
 */
export interface Offer2ApiCampaign {
  campaign_id: number;
  store_id?: number | null;
  tracking_type: string;
  campaign_vertical: string;
  currency_name_singular: string;
  currency_name_plural: string;
  network_epc: string;
  icon: string;
  name: string;
  tracking_url: string;
  instructions: string;
  disclaimer?: string | null;
  description: string;
  short_description?: string;
  offer_sticker_text_1?: string;
  offer_sticker_text_2?: string | null;
  offer_sticker_text_3?: string | null;
  offer_sticker_color_1?: string;
  offer_sticker_color_2?: string;
  offer_sticker_color_3?: string;
  sort_order_setting?: number | null;
  category_1?: string;
  category_2?: string | null;
  amount: number;
  payout_usd: number;
  start_datetime: string;
  end_datetime: string;
  is_multi_reward: boolean;
}

/**
 * Country filter configuration from Offer2 API
 */
export interface Offer2ApiCountryFilter {
  include: Record<string, {
    id: number;
    code: string;
    name: string;
  }>;
  exclude: any[];
}

/**
 * Operating system filter configuration from Offer2 API
 */
export interface Offer2ApiOSFilter {
  android: boolean;
  ios: boolean;
  web: boolean;
  min_ios?: number | null;
  max_ios?: number | null;
  min_android?: number | null;
  max_android?: number | null;
}

/**
 * Complete campaign data structure from Offer2 API
 * Includes campaign details and targeting filters
 */
export interface Offer2ApiCampaignData {
  Offer: Offer2ApiCampaign;
  Country: Offer2ApiCountryFilter;
  State: { include: any[]; exclude: any[] };
  City: { include: any[]; exclude: any[] };
  Connection_Type: { cellular: boolean; wifi: boolean };
  Device: { include: any[]; exclude: any[] };
  OS: Offer2ApiOSFilter;
}

/**
 * Complete API response structure from Offer2 provider
 */
export interface Offer2ApiResponse {
  status: string;
  data: Record<string, Offer2ApiCampaignData>;
}


const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Mock Offer1 Payload
const offer1Payload = {
  query: {
    pubid: '1',
    appid: 1,
    country: '',
    platform: 'all',
  },
  response: {
    currency_name: 'Coins',
    offers_count: 5,
    offers: [
      {
        offer_id: '19524555',
        offer_name: 'MyGym - iOS',
        offer_desc: 'Play and reach level 23 within 14 days.',
        call_to_action: 'Play and reach level 23 within 14 days.',
        disclaimer: 'This offer rewards within 24 hours. New users only.',
        offer_url: 'https://example.com/offer1',
        payout: 10.675,
        payout_type: 'cpe',
        amount: 8873,
        image_url: 'https://picsum.photos/300/200?random=1',
        countries: ['NZ'],
        platform: 'mobile',
        device: 'iphone_ipad',
        last_modified: 1645095666,
      },
      {
        offer_id: '19524556',
        offer_name: 'Test Game - Android',
        offer_desc: 'Test description for Android game',
        call_to_action: 'Install and play for 30 minutes',
        offer_url: 'https://example.com/offer2',
        payout: 5.0,
        payout_type: 'cpe',
        amount: 5000,
        image_url: 'https://picsum.photos/300/200?random=2',
        countries: ['US'],
        platform: 'mobile',
        device: 'android',
        last_modified: 1645095666,
      },
      {
        offer_id: '19524557',
        offer_name: 'Desktop App - Windows',
        offer_desc: 'Download and install desktop application',
        call_to_action: 'Complete installation and registration',
        offer_url: 'https://example.com/offer3',
        payout: 15.0,
        payout_type: 'cpe',
        amount: 15000,
        image_url: 'https://picsum.photos/300/200?random=3',
        countries: ['US', 'CA'],
        platform: 'desktop',
        device: 'windows',
        last_modified: 1645095666,
      },
      {
        offer_id: '19524558',
        offer_name: '', // Invalid: missing name - should be skipped
        offer_desc: 'This offer has no name',
        call_to_action: 'Test invalid offer',
        offer_url: 'https://example.com/offer4',
        payout: 3.0,
        payout_type: 'cpe',
        amount: 3000,
        image_url: 'https://picsum.photos/300/200?random=4',
        countries: ['US'],
        platform: 'mobile',
        device: 'android',
        last_modified: 1645095666,
      },
      {
        offer_id: '19524559',
        offer_name: 'Invalid URL Offer',
        offer_desc: 'This offer has invalid URL',
        call_to_action: 'Test invalid URL',
        offer_url: 'not-a-valid-url', // Invalid: bad URL - should be skipped
        payout: 2.0,
        payout_type: 'cpe',
        amount: 2000,
        image_url: 'https://picsum.photos/300/200?random=5',
        countries: ['US'],
        platform: 'desktop',
        device: 'windows',
        last_modified: 1645095666,
      },
    ],
  },
};

// Mock Offer2 Payload
const offer2Payload = {
  status: 'success',
  data: {
    '15828': {
      Offer: {
        campaign_id: 15828,
        store_id: null,
        tracking_type: 'CPA',
        campaign_vertical: 'professional_finance',
        currency_name_singular: 'coin',
        currency_name_plural: 'coins',
        network_epc: '4.8359',
        icon: 'https://picsum.photos/300/200?random=6',
        name: 'Sofi',
        tracking_url: 'https://example.com/tracking1',
        instructions:
          'Register with VALID personal information, Make a minimum deposit of $50, Redeem your points! *New Users Only!',
        disclaimer: null,
        description: 'SoFi is a one-stop shop for your finances, designed to help you Get Your Money Right.',
        short_description: 'Make a Deposit to Earn!',
        offer_sticker_text_1: 'RECOMMENDED',
        offer_sticker_text_2: null,
        offer_sticker_text_3: null,
        offer_sticker_color_1: 'D100BC',
        offer_sticker_color_2: 'FFFFFF',
        offer_sticker_color_3: 'FFFFFF',
        sort_order_setting: null,
        category_1: 'free',
        category_2: null,
        amount: 53550,
        payout_usd: 69.25,
        start_datetime: '2022-04-19 11:58:30',
        end_datetime: '2042-04-19 04:59:00',
        is_multi_reward: false,
      },
      Country: {
        include: {
          US: {
            id: 243,
            code: 'US',
            name: 'United States',
          },
        },
        exclude: [],
      },
      State: {
        include: [],
        exclude: [],
      },
      City: {
        include: [],
        exclude: [],
      },
      Connection_Type: {
        cellular: true,
        wifi: true,
      },
      Device: {
        include: [],
        exclude: [],
      },
      OS: {
        android: false,
        ios: true,
        web: true,
        min_ios: null,
        max_ios: null,
        min_android: null,
        max_android: null,
      },
    },
    '15829': {
      Offer: {
        campaign_id: 15829,
        store_id: null,
        tracking_type: 'CPA',
        campaign_vertical: 'gaming',
        currency_name_singular: 'coin',
        currency_name_plural: 'coins',
        network_epc: '3.5',
        icon: 'https://picsum.photos/300/200?random=7',
        name: 'Gaming App',
        tracking_url: 'https://example.com/tracking2',
        instructions: 'Download and play for 1 hour',
        disclaimer: null,
        description: 'A fun gaming app for mobile devices',
        short_description: 'Play and Earn!',
        offer_sticker_text_1: 'NEW',
        offer_sticker_text_2: null,
        offer_sticker_text_3: null,
        offer_sticker_color_1: '00FF00',
        offer_sticker_color_2: 'FFFFFF',
        offer_sticker_color_3: 'FFFFFF',
        sort_order_setting: null,
        category_1: 'gaming',
        category_2: null,
        amount: 25000,
        payout_usd: 25.0,
        start_datetime: '2022-04-19 11:58:30',
        end_datetime: '2042-04-19 04:59:00',
        is_multi_reward: false,
      },
      Country: {
        include: {
          US: {
            id: 243,
            code: 'US',
            name: 'United States',
          },
        },
        exclude: [],
      },
      State: {
        include: [],
        exclude: [],
      },
      City: {
        include: [],
        exclude: [],
      },
      Connection_Type: {
        cellular: true,
        wifi: true,
      },
      Device: {
        include: [],
        exclude: [],
      },
      OS: {
        android: true,
        ios: true,
        web: false,
        min_ios: null,
        max_ios: null,
        min_android: null,
        max_android: null,
      },
    },
  },
};

// Routes
app.get('/offer1', (req, res) => {
  console.log('📥 Offer1 API called');
  res.json(offer1Payload);
});

app.get('/offer2', (req, res) => {
  console.log('📥 Offer2 API called');
  res.json(offer2Payload);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Mock server is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Mock API Server running on http://localhost:${PORT}`);
  console.log(`📡 Offer1 endpoint: http://localhost:${PORT}/offer1`);
  console.log(`📡 Offer2 endpoint: http://localhost:${PORT}/offer2`);
  console.log(`\n💡 Update your .env file with:`);
  console.log(`   OFFER1_URL=http://localhost:${PORT}/offer1`);
  console.log(`   OFFER2_URL=http://localhost:${PORT}/offer2`);
});


// ---------------------------------------------------------------------------
// Google Ads landing pages — gutter guard installation.
//
// ISOLATED from the organic site: these pages are noindex, are excluded from
// the sitemap (astro.config.mjs), are not linked from any page or navigation,
// and use their own layout + stylesheet (LandingLayout / lp.css).
//
// Everything that may change (season, product, warranty, ratings, tracking IDs)
// lives here. To add another city later: add one entry to LP_PAGES.
// ---------------------------------------------------------------------------
import { SITE } from '../site';

/** Master switch for the Christmas look. false = every decoration and all seasonal
 *  messaging disappears (nothing is rendered), and the layout is unchanged. */
export const christmasTheme = false;

/** Name shown on the landing pages (the main site data omits the "&"). */
export const businessName = 'Olson Landscaping & Pro Wash LLC';

/** Google Ads tracking. Leave `id` empty and NO Google script is loaded at all.
 *  id:        'AW-1234567890'
 *  leadLabel: conversion label for the estimate-form conversion action
 *  callLabel: (optional) conversion label for tapping the phone number */
export const googleAds = {
  id: 'AW-17707616221',
  leadLabel: 'E-T-CLz0mtcdEN2P0_tB',
  callLabel: 'IUTACKnantcdEN2P0_tB',
};

/** Product being installed. Shown to visitors exactly as written here.
 *  No dealer / certification / partnership claims unless the owner confirms one. */
export const product = {
  brand: 'LeafBlaster Pro®',
  manufacturer: 'Gutterglove Inc.',
  descriptor: 'stainless-steel micro-mesh gutter protection',
  specs: [
    { label: 'Product', value: 'Stainless-Steel Micro-Mesh Gutter Guard' },
    { label: 'Manufacturer', value: 'Gutterglove Inc.' },
    { label: 'Size', value: '5-inch' },
    { label: 'Finish', value: 'Mill finish' },
    { label: 'Mesh', value: '30 mesh' },
    { label: 'Installation', value: 'Professionally installed' },
  ],
};

/** Manufacturer-supplied marketing assets (optimized copies; originals untouched).
 *  These are NOT photos of Olson jobs — never caption them as our work. */
export const productImages = {
  logo: { src: '/images/lp/leafblaster-pro-logo.webp', width: 600, height: 253 },
  meshCloseup: {
    base: '/images/lp/leafblaster-mesh-closeup', widths: [800, 1500], width: 1500, height: 844,
    alt: 'Close-up of LeafBlaster Pro stainless-steel micro-mesh installed along a gutter below the shingles',
    caption: 'LeafBlaster Pro® stainless-steel micro-mesh product photography.',
  },
  howItWorks: {
    base: '/images/lp/leafblaster-how-it-works', widths: [640, 1100], width: 1100, height: 1100,
    alt: 'Cutaway rendering of a gutter: rainwater passes through the micro-mesh into the gutter while leaves stay on top',
    caption: 'Manufacturer illustration of micro-mesh water-flow technology.',
  },
  installation: {
    base: '/images/lp/leafblaster-installation', widths: [640, 1000], width: 1000, height: 667,
    alt: 'Installer fastening a micro-mesh gutter guard to the front edge of a gutter with a drill',
    caption: 'Manufacturer installation demonstration.',
  },
};

export const warranties = {
  workmanship: '3-Year Installation Workmanship Warranty',
  // From Gutterglove's "40 Year Limited Parts Warranty" for LeafBlaster Pro (rev. 7/1/2025):
  // parts only; reduced to 10 years within 5 miles of ANY shoreline, lakes included.
  // Always show `shorelineShort` next to `manufacturer`: most Bellevue homes are that close.
  manufacturer: '40-Year Limited Manufacturer Parts Warranty',
  shorelineShort: '10 years within 5 miles of a shoreline',
  workmanshipNote:
    'The installation workmanship warranty is provided by Olson Landscaping & Pro Wash LLC.',
  manufacturerNote:
    'Gutterglove warrants LeafBlaster Pro parts against manufacturing defects for 40 years, and the warranty transfers to a new owner. It covers parts only, not labor or shipping.',
  shorelineNote:
    'Within 5 miles of a shoreline, including Lake Washington and Lake Sammamish, the manufacturer warranty is 10 years. That applies to many Bellevue homes.',
  manufacturerTermsUrl:
    'https://leafblasterpro.com/wp-content/uploads/2025/07/LeafBlaster-Pro-40-YEAR-LIMITED-PARTS-WARRANTY-Updated-7.1.2025.pdf',
};

/** Google rating and review count, confirmed by the owner (Dec 2026). */
export const reviewStats = {
  rating: '4.9',
  count: '65',
  profileUrl: 'https://share.google/AgZMFqSlqD7IaW9Fu',
  writeUrl: 'https://share.google/AgZMFqSlqD7IaW9Fu',
};

/** Real customer reviews only. Paste verbatim from Google. Empty = no quote cards are
 *  shown (the rating summary + link to the Google profile still appear).
 *  { quote: '…', name: 'First L.', source: 'Google', service: 'Gutter cleaning' }  */
export const reviews: { quote: string; name: string; source: string; service: string }[] = [];

/** Empty = privacy policy shows as plain text (the main site has no policy page yet). */
export const privacyUrl = '';

export interface LpPage {
  slug: string;
  city: string;
  region: string;
  /** Nearby areas that are genuinely inside the service area (from site data). */
  nearby: string[];
  title: string;
  description: string;
}

export const LP_PAGES: LpPage[] = [
  {
    slug: 'bellevue-gutter-guard-installation',
    city: 'Bellevue',
    region: 'WA',
    nearby: ['Kirkland', 'Redmond', 'Sammamish', 'Issaquah'],
    title: 'Gutter Guard Installation in Bellevue, WA — Free Estimate',
    description:
      'LeafBlaster Pro stainless-steel micro-mesh gutter guards, professionally installed in Bellevue, WA. Free, no-obligation estimate. Call 425-446-0547.',
  },
];

/** Wisetack financing. This is Wisetack's pre-approved merchant wording
 *  (wisetack.com/marketing-toolkit): don't paraphrase it, don't add rates or
 *  "guaranteed approval" claims, and keep `disclosure` on the page wherever
 *  financing is mentioned. */
export const financing = {
  headline: 'We offer financing',
  body: 'We’ve partnered with Wisetack to offer our customers flexible financing options, so you can pay over time rather than all at once.',
  /** Your Wisetack "Prequal Link". While empty, the button goes to the estimate form. */
  prequalUrl: '',
  disclosure:
    '*All financing is subject to credit approval. Your terms may vary. Payment options through Wisetack are provided by our lending partners. For example, a $5,500 purchase could cost $253.54 per month for 24 months, based on a 9.9% APR, or $1,833.33 per month for 3 months, based on a 0% APR. Offers range from 0 to 35.9% APR based on amount requested and creditworthiness. Not all merchants and lending partners participate in 0% interest programs. Terms range from 3 - 120 months and may vary based on merchant, lending partner, or transaction size. State interest rate caps may apply. No prepaid finance charges or participation fees. See additional terms at ',
  termsLabel: 'wisetack.com/faqs',
  termsUrl: 'https://www.wisetack.com/faqs',
};

/** Featurable Google-review widget. It loads only when a visitor scrolls near
 *  the reviews section. Set `id` to '' to remove it. */
export const reviewWidget = {
  id: 'fca01de7-f89b-47ce-93c9-3c36f4d36de1',
  src: 'https://featurable.com/assets/bundle.js',
};

/** Seasonal offer. For a future campaign change the text and `ends`; set
 *  `enabled` to false to turn it off. It removes itself after `ends`.
 *  Don't call the cleaning "free": it is part of every installation. */
export const promo = {
  enabled: true,
  name: '2027 New Year’s Special',
  deal: '10% OFF',
  what: 'Gutter Guard Installation',
  plus: '+ Full Gutter Cleaning Included',
  /** 11:59 PM Pacific (standard time, UTC-8). */
  ends: '2027-01-15T23:59:00-08:00',
  endsShort: 'Jan 15',
  cta: 'Claim My New Year’s Offer',
  stickyCta: 'Claim 10% Off',
  terms: '10% off applies to qualifying gutter guard installations only, not gutter repairs or other services. Request your estimate by 11:59 PM Pacific on January 15, 2027 to qualify. Installation may be scheduled after that date.',
};

/** What is done on every installation. */
export const everyJob = {
  eyebrow: 'Included on every job',
  title: 'Complete Gutter Guard Installation',
  items: [
    'Full gutter system inspection',
    'Complete gutter cleaning',
    'Downspout clearing and flow testing',
    'Premium stainless-steel micro-mesh guards',
    'Professional installation',
    'Jobsite cleanup',
    '3-year workmanship warranty',
  ],
  note: 'Any necessary gutter repairs can be quoted separately.',
};

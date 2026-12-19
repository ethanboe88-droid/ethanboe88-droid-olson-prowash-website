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
export const christmasTheme = true;

/** Name shown on the landing pages (the main site data omits the "&"). */
export const businessName = 'Olson Landscaping & Pro Wash LLC';

/** Google Ads tracking. Leave `id` empty and NO Google script is loaded at all.
 *  id:        'AW-1234567890'
 *  leadLabel: conversion label for the estimate-form conversion action
 *  callLabel: (optional) conversion label for tapping the phone number */
export const googleAds = {
  id: '',
  leadLabel: '',
  callLabel: '',
};

/** Product being installed. Shown to visitors exactly as written here. */
export const product = {
  // Set to '' to hide the brand name everywhere and describe the product generically.
  brand: 'Gutterglove',
  model: 'Pro',
  descriptor: 'stainless-steel micro-mesh gutter protection',
};

export const warranties = {
  workmanship: '3-Year Installation Workmanship Warranty',
  manufacturer: '30-Year Limited Manufacturer Product Warranty',
  workmanshipNote:
    'The installation workmanship warranty is provided by Olson Landscaping & Pro Wash LLC.',
  manufacturerNote:
    'The limited manufacturer product warranty applies to qualifying gutter guard products and is subject to the manufacturer’s applicable terms, conditions and exclusions.',
  // Fill in when the dedicated warranty terms page exists. Empty = no link is rendered.
  termsUrl: '',
};

/** Same figures the main site already publishes (reviews page / schema). */
export const reviewStats = {
  rating: '4.9',
  count: '54+',
  profileUrl: SITE.googleBusinessUrl,
  writeUrl: SITE.googleReviewUrl,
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
      'Professionally installed stainless-steel micro-mesh gutter guards in Bellevue, WA. 3-year workmanship warranty. Free, no-obligation estimate. Call 425-446-0547.',
  },
];

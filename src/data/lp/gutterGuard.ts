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
  id: '',
  leadLabel: '',
  callLabel: '',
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
 *  These are NOT photos of Olson jobs — captions say so. */
export const productImages = {
  logo: { src: '/images/lp/leafblaster-pro-logo.webp', width: 600, height: 253 },
  meshCloseup: {
    base: '/images/lp/leafblaster-mesh-closeup', widths: [800, 1500], width: 1500, height: 844,
    alt: 'Close-up of LeafBlaster Pro stainless-steel micro-mesh installed along a gutter below the shingles',
    caption: 'LeafBlaster Pro micro-mesh. Product photo, not an Olson job.',
  },
  howItWorks: {
    base: '/images/lp/leafblaster-how-it-works', widths: [640, 1100], width: 1100, height: 1100,
    alt: 'Cutaway rendering of a gutter: rainwater passes through the micro-mesh into the gutter while leaves stay on top',
    caption: 'How it works: water drops through the mesh while leaves stay on top. Manufacturer rendering.',
  },
  installation: {
    base: '/images/lp/leafblaster-installation', widths: [640, 1000], width: 1000, height: 667,
    alt: 'Installer fastening a micro-mesh gutter guard to the front edge of a gutter with a drill',
    caption: 'Manufacturer photo of gutter guard installation. Not an Olson crew or job.',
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
      'LeafBlaster Pro stainless-steel micro-mesh gutter guards, professionally installed in Bellevue, WA. Free, no-obligation estimate. Call 425-446-0547.',
  },
];

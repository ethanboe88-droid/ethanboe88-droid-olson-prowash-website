// The six Google Ads sitelink pages under the Bellevue landing page.
// noindex, excluded from the sitemap (the /lp/ filter) and not linked from the main site.
// Offer, ratings, warranty names and tracking IDs come from ./gutterGuard.ts.
import { LP_PAGES, financing } from './gutterGuard';

export const city = LP_PAGES[0];
export const base = `/lp/${city.slug}/`;

export type SitelinkKey = 'estimate' | 'special-offer' | 'our-system' | 'financing' | 'reviews' | 'warranty';

export const sitelinks: { key: SitelinkKey; label: string; title: string; description: string }[] = [
  {
    key: 'estimate',
    label: 'Free estimate',
    title: 'Free Gutter Guard Estimate in Bellevue, WA',
    description: 'Request a free, no-obligation gutter guard estimate in Bellevue, WA. Measured, quoted in writing.',
  },
  {
    key: 'special-offer',
    label: 'Special offer',
    title: 'Gutter Guard Special Offer in Bellevue, WA',
    description: 'Current offer on LeafBlaster Pro gutter guard installation in Bellevue, WA, with terms and deadline.',
  },
  {
    key: 'our-system',
    label: 'Our gutter guard',
    title: 'LeafBlaster Pro Gutter Guards in Bellevue, WA',
    description: 'LeafBlaster Pro stainless-steel micro-mesh by Gutterglove, professionally installed in Bellevue, WA.',
  },
  {
    key: 'financing',
    label: 'Financing',
    title: 'Gutter Guard Financing in Bellevue, WA',
    description: 'Financing information for gutter guard installation in Bellevue, WA. Free estimates available now.',
  },
  {
    key: 'reviews',
    label: 'Reviews',
    title: 'Olson Pro Wash Customer Reviews — Bellevue Gutter Guards',
    description: 'Google reviews of Olson Landscaping & Pro Wash LLC, serving Bellevue, WA. Request a free estimate.',
  },
  {
    key: 'warranty',
    label: 'Warranty',
    title: 'Gutter Guard Warranty Protection in Bellevue, WA',
    description: '3-year installation workmanship warranty and the LeafBlaster Pro limited manufacturer parts warranty.',
  },
];

/** Manufacturer lifestyle photo. NOT a photo of our team or our work. */
export const lifestyle = {
  base: '/images/lp/leafblaster-lifestyle', widths: [800, 1400], width: 1400, height: 934,
  alt: 'Installer on a ladder fastening a micro-mesh gutter guard to a gutter with a drill',
  caption: 'Manufacturer lifestyle photography.',
};

/** Wisetack application link for the financing page. Empty = the button goes to the
 *  estimate form. Paste the link between the quotes once Wisetack is live. */
export const wisetackLink: string = financing.prequalUrl || '';

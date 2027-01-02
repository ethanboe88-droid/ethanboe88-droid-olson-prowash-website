// Warranty wording for the sitelink warranty page.
// Copied word for word from src/pages/warranty.astro on 2027-01-01.
// If the wording changes there, change it here too.
import { SITE } from '../site';

export const manufacturerPoints = [
  { k: 'Who provides it', v: 'Gutterglove, Inc., the maker of LeafBlaster Pro.' },
  { k: 'Term', v: '40 years from the original installation date.' },
  { k: 'Near water', v: 'Reduced to 10 years for any property within 5 miles of a shoreline, including lakes, seas and oceans. That includes many homes near Puget Sound, Lake Washington, Lake Sammamish and Lake Stevens.' },
  { k: 'What it covers', v: 'Defects in manufactured parts. Parts only: no labor, hardware or shipping.' },
  { k: 'Transfer', v: 'Transferable to a subsequent owner of the home.' },
  { k: 'Keep your paperwork', v: 'Keep the warranty document with your original receipt. The manufacturer states the warranty is void without them.' },
  { k: 'Claims', v: 'Within 90 days of discovering a defect: Gutterglove at 877-662-5644 or customerservice@gutterglove.com.' },
];

export const terms: { title: string; intro?: string; items?: string[]; outro?: string }[] = [
  {
    title: '1. What this warranty covers',
    intro: `${SITE.legalName} ("Olson", "we") warrants the workmanship of gutter guard installations we perform for 3 years from the date the installation is completed. This warranty covers only:`,
    items: [
      'Gutter guards that come loose, lift, separate or fall because of how we installed them.',
      'Other problems caused by something we did wrong while installing the guards.',
    ],
    outro: 'Nothing else is covered.',
  },
  {
    title: '2. What we will do',
    intro: 'For a covered problem we will repair or reinstall the affected area at no charge for labor or installation materials. We choose the appropriate repair.',
  },
  {
    title: '3. What is not covered',
    intro: 'This warranty does not cover problems caused by or consisting of:',
    items: [
      'Defects in the gutter guard product itself. Those fall under the manufacturer warranty.',
      'Weather and natural events: windstorms, hail, heavy snow or ice, ice dams, flooding, fire, lightning, earthquakes or other acts of God.',
      'Falling trees or branches, or impact from any object.',
      'Damage by animals, birds, insects or rodents.',
      'Damage from ladders, foot traffic, pressure washing, roofing, painting, solar, holiday lighting or other work done by anyone other than us.',
      'Any repair, alteration, removal or reinstallation of the guards by anyone other than us.',
      'Normal maintenance: leaves, needles, seeds, moss, algae, pollen, sap, roof granules or droppings collecting on top of the guards. Occasional brushing or rinsing is expected and is not a defect.',
      'Clogged downspouts or underground drain lines.',
      'Overflow from unusually heavy rainfall, or from roof areas and valleys that send more water than the gutter system can carry.',
      'Existing conditions: the age, size, pitch or condition of your gutters, downspouts, fascia, soffits or roof, including rot, sagging or repairs you declined.',
      'Appearance changes that do not affect function, such as fading, staining, oxidation or streaks.',
      'Settling or movement of the building, misuse, neglect, vandalism or accidental damage.',
      'Indirect or consequential damage, including to interiors, foundations, landscaping or personal property, and mold or mildew, except where the law does not allow this exclusion.',
    ],
  },
  {
    title: '4. Your responsibilities',
    items: [
      'Pay for the installation in full.',
      'Keep your invoice showing the installation date and address.',
      'Tell us within 30 days of noticing a problem.',
      'Give us safe access to inspect and repair before anyone else works on the guards.',
      'Keep your roof, gutters and downspouts reasonably maintained.',
    ],
  },
  {
    title: '5. How to make a claim',
    intro: `Call ${SITE.phone} or email ${SITE.email} with your name, the property address, the installation date, a description of the problem and photos if you can take them safely from the ground. We aim to respond within 5 business days to arrange an inspection.`,
    outro: 'If the inspection shows the problem is not covered, we will explain why and quote any repair before doing it. Any service visit fee will be told to you before we come out.',
  },
  {
    title: '6. Transfer to a new owner',
    intro: 'If you sell your home, the rest of the 3-year term may be transferred once to the new owner. Send us written notice with the new owner’s name and contact details within 30 days of the sale.',
  },
  {
    title: '7. Limits',
    intro: 'This is the only express warranty Olson gives for gutter guard installation workmanship. Our total liability under it will not exceed the amount you paid for the installation. It does not promise that gutters will never need maintenance or that no debris will ever enter them.',
    outro: 'Nothing in this warranty limits any right you have under Washington law that cannot be waived or limited.',
  },
];

/**
 * Pickixo's iPhone apps that are live on the Apple App Store, checked
 * 2026-12-01 with the iTunes lookup API (US storefront). Apple has no
 * Bangladesh storefront, so links use the US store; the App Store opens
 * the visitor's own storefront when the app is offered there.
 *
 * Blurbs only repeat what each App Store description says.
 */
export type AppStoreApp = {
  id: string;
  name: string;
  nameBn?: string;
  blurb: string;
};

export const appStoreUrl = (id: string) => `https://apps.apple.com/app/id${id}`;

export const APP_STORE_APPS: AppStoreApp[] = [
  {
    id: '6828965979',
    name: 'Polyscan: Offline Scanner OCR',
    blurb: 'Scan paper and read the text on your phone, in 122 languages including Bangla.',
  },
  {
    id: '6818710431',
    name: 'ArchiveX File Manager',
    blurb: 'Open ZIP, RAR and 7Z files and create ZIPs, all on your iPhone or iPad.',
  },
  {
    id: '6839465224',
    name: 'Khamar Bondhu',
    nameBn: 'খামার বন্ধু - গরু পালন ও হিসাব',
    blurb: 'Weight, vaccine reminders, milk and egg records and farm accounts, in Bangla and English.',
  },
  {
    id: '6839244679',
    name: 'ConstructionCalc: Feet & Inch',
    blurb: 'A feet-inch-fraction calculator that works like a tape measure.',
  },
  {
    id: '6839740506',
    name: 'Pickixo Music Player',
    blurb: 'Offline player for the music you own, with a 10-band equalizer and gapless playback.',
  },
  {
    id: '6840292965',
    name: 'PlanTally: PDF Takeoff Measure',
    blurb: 'Measure PDF construction drawings to scale and turn them into a priced bid, on iPad, iPhone and Mac.',
  },
];

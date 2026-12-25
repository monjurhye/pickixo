/**
 * The words on each app's own page (/pathik, /polyscan, …), rendered by
 * src/components/apps/AppLandingPage.tsx.
 *
 * Source of truth: each app's live store listing, read on 2026-12-01 (Google
 * Play, and the iTunes lookup API for the App Store), plus its privacy policy.
 * Nothing here may say more than the listing does — these strings are also
 * published as FAQPage and MobileApplication structured data, and an AI answer
 * will repeat them as fact. When a listing changes, change the page with it.
 *
 * Claims to keep honest in particular:
 *  - pathik estimates a train's position from the timetable; it is not GPS.
 *  - pathik, Sonali Info and Protaruna Checker are not official apps of
 *    Bangladesh Railway, Sonali Bank, bKash, Nagad or anyone else.
 *  - Pickixo Music Player is a free download with a trial, not a free app.
 */
import { playUrl } from './play-apps';
import { appStoreUrl } from './app-store-apps';

export type Lang = 'bn' | 'en';
type QA = { q: string; a: string };

export type AppPage = {
  /** Site path of the page, e.g. '/pathik'. */
  path: string;
  /** Short brand name used in breadcrumbs and links. */
  name: string;
  /** The exact title on the store listing. */
  storeName: string;
  /** Main language of the page; `other` holds a summary in the second one. */
  lang: Lang;
  languages: string[];
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  /** The answer-first sentence an AI overview can lift whole. */
  lead: string;
  /** Google Play package id. */
  play?: string;
  /** App Store numeric id. */
  appStore?: string;
  privacy?: string;
  support?: string;
  /** schema.org applicationCategory. */
  category: string;
  /** False when anything is paywalled beyond removing ads. */
  free: boolean;
  /** One line on price, ads and purchases, shown under the store buttons. */
  pricing: string;
  features: { title: string; body: string }[];
  sections?: { heading: string; body: string }[];
  howTo?: { heading: string; steps: string[] };
  notes: string[];
  faq: QA[];
  other: { lang: Lang; heading: string; body: string };
  updated: string;
};

const UPDATED = '2026-12-01';

export const playLink = (app: AppPage) => (app.play ? playUrl(app.play) : undefined);
export const appStoreLink = (app: AppPage) => (app.appStore ? appStoreUrl(app.appStore) : undefined);
export const storeUrls = (app: AppPage) =>
  [playLink(app), appStoreLink(app)].filter((u): u is string => Boolean(u));

export const APP_PAGES: AppPage[] = [
  // ------------------------------------------------------------------ pathik
  {
    path: '/pathik',
    name: 'pathik',
    storeName: 'pathik: ট্রেনের সময়সূচি BD',
    lang: 'bn',
    languages: ['bn', 'en'],
    title: 'pathik: বাংলাদেশ ট্রেনের সময়সূচি অ্যাপ ২০২৬ — অফ ডে ও ট্রেন কোথায়',
    description:
      'pathik একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ: বাংলাদেশের আন্তঃনগর, মেইল ও কমিউটার ট্রেনের সময়সূচি, '
      + 'দুই স্টেশনের মধ্যে ট্রেন খোঁজা, সাপ্তাহিক অফ ডে আর ট্রেন এখন আনুমানিক কোথায় — সহজ বাংলায়।',
    eyebrow: 'অ্যান্ড্রয়েড অ্যাপ · ফ্রি',
    h1: 'pathik: বাংলাদেশের ট্রেনের সময়সূচি অ্যাপ',
    lead:
      'pathik একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ, যেটায় বাংলাদেশের সব আন্তঃনগর, মেইল ও কমিউটার ট্রেনের '
      + 'সময়সূচি, সাপ্তাহিক অফ ডে আর ট্রেন এখন আনুমানিক কোথায় আছে, সহজ বাংলায় দেখা যায়।',
    play: 'com.hyelabs.bdraillive',
    privacy: '/pathik-api/privacy',
    category: 'TravelApplication',
    free: true,
    pricing: 'সম্পূর্ণ ফ্রি, অ্যাকাউন্ট লাগে না। অ্যাপে বিজ্ঞাপন দেখানো হয়।',
    features: [
      { title: 'সারাদেশের ট্রেনের সময়সূচি', body: 'ঢাকা, চট্টগ্রাম, সিলেট, রাজশাহী, খুলনা, রংপুরসহ সারাদেশের আন্তঃনগর, মেইল ও কমিউটার ট্রেন। প্রতিটা স্টেশনে ট্রেন কখন পৌঁছায় আর কখন ছাড়ে।' },
      { title: 'দুই স্টেশনের মধ্যে ট্রেন খুঁজুন', body: 'কোথা থেকে কোথায় যাবেন বেছে নিন, ওই রুটের সব ট্রেন ছাড়ার সময় অনুযায়ী সাজানো দেখাবে।' },
      { title: 'অফ ডে (সাপ্তাহিক বন্ধ)', body: 'কোন ট্রেন সপ্তাহের কোন দিন চলে না, যাত্রার আগেই দেখে নিন।' },
      { title: 'ট্রেন এখন কোথায়?', body: 'সময়সূচি দেখে ট্রেন এখন আনুমানিক কোন স্টেশনের কাছে আছে, ম্যাপে দেখায়। আরও নিশ্চিত হতে অ্যাপ থেকেই রেলওয়ের SMS সেবায় (16318) ট্রেনের অবস্থান জানতে পারেন। যাত্রীরা চাইলে নিজের লোকেশন শেয়ার করেন, তাতে অন্যরাও অবস্থান ভালো বোঝেন।' },
      { title: 'কাছের স্টেশন', body: 'আপনার কাছের স্টেশন, সেখান দিয়ে কোন কোন ট্রেন যায় আর পৌঁছানোর আনুমানিক সময়। লোকেশন দেওয়া ঐচ্ছিক।' },
      { title: 'ফেভারিট ট্রেন', body: 'নিয়মিত যে ট্রেনে যান সেটা সেভ করে রাখুন, এক চাপে খুলুন।' },
      { title: 'RailBot: বাংলায় প্রশ্ন করুন', body: 'ট্রেন নিয়ে যেকোনো প্রশ্ন বাংলায় লিখুন, AI সহায়ক RailBot উত্তর দেবে।' },
    ],
    sections: [
      {
        heading: 'জনপ্রিয় রুট ও ট্রেন',
        body:
          'ঢাকা–চট্টগ্রাম, ঢাকা–সিলেট, ঢাকা–রাজশাহী, ঢাকা–খুলনা, ঢাকা–রংপুর, ঢাকা–কক্সবাজার ও '
          + 'ঢাকা–বেনাপোল রুটের সব ট্রেনের সময়সূচি pathik-এ আছে। যেমন সুবর্ণ এক্সপ্রেস, সোনার বাংলা '
          + 'এক্সপ্রেস, মহানগর প্রভাতী, পারাবত এক্সপ্রেস, জয়ন্তিকা এক্সপ্রেস, সিল্কসিটি এক্সপ্রেস, পদ্মা '
          + 'এক্সপ্রেস, ধূমকেতু এক্সপ্রেস, সুন্দরবন এক্সপ্রেস, চিত্রা এক্সপ্রেস, রংপুর এক্সপ্রেস, কক্সবাজার '
          + 'এক্সপ্রেস ও বেনাপোল এক্সপ্রেস।',
      },
    ],
    howTo: {
      heading: 'কীভাবে ট্রেনের সময়সূচি দেখবেন',
      steps: [
        'Google Play থেকে pathik নামিয়ে খুলুন। কোনো অ্যাকাউন্ট লাগে না।',
        'যেখান থেকে যাবেন আর যেখানে যাবেন, সেই দুই স্টেশন বেছে নিন।',
        'ওই রুটের সব ট্রেন ছাড়ার সময় অনুযায়ী দেখাবে, প্রতিটার অফ ডে-সহ।',
        'কোনো ট্রেনে চাপ দিলে প্রতিটা স্টেশনের সময় আর ট্রেন এখন আনুমানিক কোথায় আছে দেখবেন।',
      ],
    },
    notes: [
      'pathik বাংলাদেশ রেলওয়ের অফিসিয়াল অ্যাপ নয়, Pickixo-এর তৈরি একটি স্বাধীন অ্যাপ।',
      'সময়সূচির তথ্যসূত্র বাংলাদেশ রেলওয়ের অফিসিয়াল ওয়েবসাইট (railway.gov.bd)। সময়সূচি বদলাতে পারে, জরুরি যাত্রার আগে মিলিয়ে নিন।',
      'ট্রেনের অবস্থান সময়সূচি দেখে আনুমানিক হিসাব, GPS ট্র্যাকিং নয়।',
      'অ্যাপ টিকিট বিক্রি করে না।',
    ],
    faq: [
      { q: 'বাংলাদেশের ট্রেনের সময়সূচি দেখার জন্য কোন অ্যাপ আছে?', a: 'pathik একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ, যেটায় বাংলাদেশের আন্তঃনগর, মেইল ও কমিউটার ট্রেনের সময়সূচি, প্রতিটা স্টেশনে পৌঁছানো ও ছাড়ার সময়, সাপ্তাহিক অফ ডে আর ট্রেন এখন আনুমানিক কোথায় আছে — সব বাংলায় দেখা যায়। Google Play থেকে "pathik ট্রেনের সময়সূচি" লিখে নামানো যায়।' },
      { q: 'pathik কি বাংলাদেশ রেলওয়ের অফিসিয়াল অ্যাপ?', a: 'না। pathik বাংলাদেশি প্রতিষ্ঠান Pickixo-এর তৈরি একটি স্বাধীন অ্যাপ, বাংলাদেশ রেলওয়ের সাথে এর কোনো সম্পর্ক নেই। সময়সূচির তথ্য নেওয়া হয় বাংলাদেশ রেলওয়ের অফিসিয়াল ওয়েবসাইট (railway.gov.bd) থেকে।' },
      { q: 'ট্রেন এখন কোথায় আছে কীভাবে জানব?', a: 'pathik-এ ট্রেনের নাম বেছে নিলে সময়সূচি অনুযায়ী ট্রেন এখন আনুমানিক কোন স্টেশনের কাছে আছে তা ম্যাপে দেখায়। এটা GPS ট্র্যাকিং নয়, আনুমানিক হিসাব। আরও নিশ্চিত হতে অ্যাপ থেকে বাংলাদেশ রেলওয়ের SMS সেবায় (16318) ট্রেনের অবস্থান জানতে পারেন; এর জন্য মোবাইল অপারেটর SMS চার্জ কাটতে পারে।' },
      { q: 'কোন ট্রেন কোন দিন বন্ধ থাকে (অফ ডে) কীভাবে দেখব?', a: 'pathik-এ প্রতিটা ট্রেনের পাতায় তার সাপ্তাহিক অফ ডে লেখা থাকে। দুই স্টেশনের মধ্যে ট্রেন খুঁজলেও কোন ট্রেন কোন দিন চলে না তা দেখা যায়, তাই যাত্রার দিন বেছে নেওয়ার আগে মিলিয়ে নিতে পারেন।' },
      { q: 'pathik দিয়ে কি ট্রেনের টিকিট কাটা যায়?', a: 'না। pathik টিকিট বিক্রি করে না এবং কোনো পেমেন্ট নেয় না। টিকিট কাটতে বাংলাদেশ রেলওয়ের অফিসিয়াল ই-টিকেটিং সেবা বা স্টেশনের কাউন্টার ব্যবহার করুন।' },
      { q: 'অ্যাপটি কি ফ্রি? অ্যাকাউন্ট খুলতে হয়?', a: 'হ্যাঁ, pathik সম্পূর্ণ ফ্রি; অ্যাপে বিজ্ঞাপন দেখানো হয়। কোনো অ্যাকাউন্ট খুলতে হয় না, নাম, ফোন নম্বর বা ইমেইলও চাওয়া হয় না।' },
      { q: 'ঈদের সময় ট্রেনের সময়সূচি কি বদলায়?', a: 'ঈদ বা বিশেষ ছুটিতে বাংলাদেশ রেলওয়ে কখনো বিশেষ ট্রেন চালায় বা সময়সূচি ও অফ ডে বদলায়। pathik অফিসিয়াল সূত্র থেকে তথ্য হালনাগাদ রাখে, তবু জরুরি যাত্রার আগে স্টেশনে বা রেলওয়ের অফিসিয়াল সূত্রে মিলিয়ে নেওয়া ভালো।' },
      { q: 'iPhone-এ কি pathik পাওয়া যায়?', a: 'এখন pathik শুধু অ্যান্ড্রয়েডে, Google Play-তে পাওয়া যায়।' },
      { q: 'Is there a Bangladesh train schedule app in Bangla?', a: 'Yes. pathik is a free Android app by Pickixo that shows Bangladesh Railway intercity, mail and commuter train schedules, station-by-station times, weekly off days and the estimated current position of a train, in Bangla and English. It is an independent app, not affiliated with Bangladesh Railway; schedule data comes from railway.gov.bd.' },
    ],
    other: {
      lang: 'en',
      heading: 'In English',
      body:
        'pathik is a free Android app for Bangladesh train schedules. It lists intercity, mail and '
        + 'commuter trains with station-by-station times, finds every train between two stations, '
        + 'shows each train’s weekly off day, and estimates where a train is right now from its '
        + 'timetable, with optional SMS tracking through Bangladesh Railway’s 16318 service. Popular '
        + 'routes include Dhaka–Chattogram, Dhaka–Sylhet, Dhaka–Rajshahi, Dhaka–Khulna and '
        + 'Dhaka–Cox’s Bazar. It is an independent app by Pickixo, not affiliated with Bangladesh '
        + 'Railway, and it does not sell tickets.',
    },
    updated: UPDATED,
  },

  // ---------------------------------------------------------- Khamar Bondhu
  {
    path: '/khamar-bondhu',
    name: 'খামার বন্ধু',
    storeName: 'খামার বন্ধু - গরু পালন ও হিসাব',
    lang: 'bn',
    languages: ['bn', 'en'],
    title: 'খামার বন্ধু: গরু পালন, ওজন মাপা, টিকা ও খামারের হিসাবের অ্যাপ',
    description:
      'খামার বন্ধু একটি ফ্রি বাংলা অ্যাপ: গরু-ছাগলের আনুমানিক ওজন, টিকার রিমাইন্ডার, রোগের লক্ষণ, '
      + 'দুধ ও ডিমের হিসাব আর খামারের লাভ-ক্ষতি। অ্যান্ড্রয়েড ও iPhone-এ।',
    eyebrow: 'অ্যান্ড্রয়েড ও iPhone অ্যাপ · ফ্রি',
    h1: 'খামার বন্ধু: গরু পালন ও খামারের হিসাবের অ্যাপ',
    lead:
      'খামার বন্ধু বাংলাদেশের খামারিদের জন্য একটি ফ্রি বাংলা অ্যাপ, যেটায় গরু-ছাগলের আনুমানিক ওজন মাপা, '
      + 'টিকার রিমাইন্ডার, রোগের লক্ষণ, দুধ-ডিমের হিসাব আর খামারের লাভ-ক্ষতি এক জায়গায় রাখা যায়।',
    play: 'com.khb.farmmate',
    appStore: '6839465224',
    privacy: '/khamar-bondhu/privacy-policy',
    category: 'BusinessApplication',
    free: true,
    pricing: 'ফ্রি, অ্যাকাউন্ট লাগে না। অ্যাপে বিজ্ঞাপন দেখানো হয়।',
    features: [
      { title: 'গরু-ছাগলের ওজন মাপা', body: 'ফিতা দিয়ে বুকের বেড় আর দৈর্ঘ্য মেপে দিলে অ্যাপ গরু, ছাগল ও ভেড়ার আনুমানিক ওজন বলে দেয়। কোরবানির হাটে কেনাবেচার সময় কাজে লাগে।' },
      { title: 'টিকার সময়সূচি ও রিমাইন্ডার', body: 'কোন পশু বা মুরগিকে কবে কোন টিকা দিতে হবে, তারিখ ধরে মনে করিয়ে দেয়।' },
      { title: 'রোগের লক্ষণ ও চিকিৎসার তথ্য', body: 'লাম্পি স্কিন, ওলান ফোলা, পেট ফাঁপা, ছাগলের বসন্তসহ গরু, ছাগল ও মুরগির সাধারণ রোগের লক্ষণ, চিকিৎসা ও প্রতিরোধের প্রাথমিক তথ্য। অ্যান্ড্রয়েডে AI দিয়ে রোগ নির্ণয়ের সুবিধাও আছে।' },
      { title: 'দুধ ও ডিমের হিসাব', body: 'গাভীর প্রতিদিনের দুধ আর মুরগির ডিমের হিসাব লিখে রাখুন। iPhone-এ ৭ ও ৩০ দিনের সারসংক্ষেপও দেখায়।' },
      { title: 'খামারের লাভ-ক্ষতি', body: 'খরচ আর বিক্রি লিখে রাখুন, লাভ না ক্ষতি এক নজরে দেখুন।' },
      { title: 'পালনের গাইড', body: 'গরু মোটাতাজাকরণ, গাভী পালন, ছাগল, দেশি মুরগি, ব্রয়লার, লেয়ার, হাঁস, কবুতর ও মাছ চাষের পদ্ধতি আর খাদ্য তালিকা।' },
      { title: 'আবহাওয়া', body: 'আপনার এলাকার আবহাওয়া আর পশুর জন্য পরামর্শ।' },
    ],
    notes: [
      'রোগ ও চিকিৎসার তথ্য শুধু প্রাথমিক ধারণার জন্য। পশু গুরুতর অসুস্থ হলে নিকটস্থ ভেটেরিনারি ডাক্তারের পরামর্শ নিন।',
      'প্রাণিসম্পদ হেল্পলাইন 16675, মৎস্য হেল্পলাইন 16135।',
      'আপনার হিসাব আপনার ফোনেই থাকে। অ্যান্ড্রয়েডে বেশিরভাগ ফিচার ইন্টারনেট ছাড়াই চলে।',
    ],
    faq: [
      { q: 'গরুর খামারের হিসাব রাখার অ্যাপ কোনটা?', a: 'খামার বন্ধু একটি ফ্রি বাংলা অ্যাপ, যেটায় গরু, ছাগল ও মুরগির খামারের খরচ, বিক্রি, দুধ আর ডিমের হিসাব রাখা যায় এবং লাভ-ক্ষতি এক নজরে দেখা যায়। অ্যান্ড্রয়েড (Google Play) আর iPhone (App Store) দুটোতেই পাওয়া যায়।' },
      { q: 'ফিতা দিয়ে গরুর ওজন কীভাবে মাপব?', a: 'ফিতা দিয়ে গরুর বুকের বেড় (সামনের পায়ের ঠিক পেছনে) আর শরীরের দৈর্ঘ্য মাপুন। খামার বন্ধু অ্যাপে এই দুই মাপ দিলে অ্যাপ গরুর আনুমানিক ওজন হিসাব করে দেয়। এটা আনুমানিক; সঠিক ওজনের জন্য দাঁড়িপাল্লাই ভরসা।' },
      { q: 'গরুর টিকা কবে দিতে হয় তা কীভাবে মনে রাখব?', a: 'খামার বন্ধু প্রাণিসম্পদ অধিদপ্তরের সূচি অনুযায়ী টিকার তালিকা দেখায়, আর আপনার পশুর জন্য তারিখ ধরে রিমাইন্ডার দেয়, যাতে কোনো টিকা বাদ না পড়ে।' },
      { q: 'অ্যাপের রোগের তথ্য কি ডাক্তারের বিকল্প?', a: 'না। খামার বন্ধুর রোগ ও চিকিৎসার তথ্য শুধু প্রাথমিক ধারণার জন্য। পশু গুরুতর অসুস্থ হলে ভেটেরিনারি ডাক্তারের পরামর্শ নিন, বা প্রাণিসম্পদ হেল্পলাইন 16675-এ ফোন করুন।' },
      { q: 'খামার বন্ধু কি ফ্রি? ইন্টারনেট লাগে?', a: 'হ্যাঁ, ফ্রি; অ্যাপে বিজ্ঞাপন আছে, অ্যাকাউন্ট লাগে না। অ্যান্ড্রয়েডে বেশিরভাগ ফিচার ইন্টারনেট ছাড়াই চলে, তাই গ্রামে নেটওয়ার্ক কম থাকলেও ব্যবহার করা যায়।' },
      { q: 'Is there a cattle farm management app in Bangla?', a: 'Yes. Khamar Bondhu is a free app for Bangladeshi farmers, in Bangla and English, on Android and iPhone. It estimates cattle and goat weight from tape measurements, reminds you of vaccinations, gives basic disease information, and keeps milk, egg and profit-and-loss records.' },
    ],
    other: {
      lang: 'en',
      heading: 'In English',
      body:
        'Khamar Bondhu is a free farm app for Bangladesh, in Bangla and English, on Android and '
        + 'iPhone. It estimates cattle, goat and sheep weight from a tape measurement, keeps a '
        + 'vaccination schedule with reminders, gives basic disease and treatment information for '
        + 'cattle, goats and poultry, records daily milk and eggs, and shows farm profit and loss. '
        + 'Its health information is a first guide only; see a veterinarian for a sick animal.',
    },
    updated: UPDATED,
  },

  // ---------------------------------------------------------------- Polyscan
  {
    path: '/polyscan',
    name: 'Polyscan',
    storeName: 'Polyscan: Offline Scanner OCR',
    lang: 'en',
    languages: ['en', 'bn'],
    title: 'Polyscan: offline document scanner with OCR in 122 languages, including Bangla',
    description:
      'Polyscan is a document scanner for Android and iPhone that reads text on your phone in 122 '
      + 'languages, including Bangla, Hindi and Arabic, and saves searchable PDFs and Word files. '
      + 'No account, no cloud.',
    eyebrow: 'Android and iPhone app · Free with ads',
    h1: 'Polyscan: an offline document scanner with OCR',
    lead:
      'Polyscan is a document scanner for Android and iPhone that turns paper into text you can '
      + 'search, copy and share, reading it on your phone in 122 languages, including Bangla, with no '
      + 'account and no cloud upload.',
    play: 'com.pickixo.polyscan',
    appStore: '6828965979',
    privacy: '/polyscan/privacy',
    support: '/polyscan/support',
    category: 'BusinessApplication',
    free: true,
    pricing: 'Every feature and language is free, with no scan limit and no watermark. Ads are removed with one optional one-time purchase; no subscription.',
    features: [
      { title: 'Scan', body: 'Hold your phone over the page; the document scanner finds the edges, straightens and crops it. Scan several pages into one document, or import pictures you already have.' },
      { title: 'Text recognition (OCR) on your phone', body: '122 languages, including English, Bangla (Bengali), Hindi, Arabic, Urdu, Persian, Tamil, Chinese, Japanese and Korean. Pick more than one for mixed pages, such as Bangla and English. English is built in; other languages are small one-time downloads, and then work offline.' },
      { title: 'Searchable PDF and Word', body: 'Share a searchable PDF (the page image with an invisible text layer), an editable Word (.docx) file, plain text or JPG images.' },
      { title: 'Tidy pages', body: 'Color, grayscale, black and white or original for each page; rotate, delete or add pages; A4, Letter or Legal page size.' },
      { title: 'ID card mode', body: 'Puts the front and back of a card on one A4 page at real size, ready to print.' },
      { title: 'Search inside your scans', body: 'Find documents by title or by the text inside them.' },
      { title: 'Private by design', body: 'No account. Scans and recognized text stay on your phone and are never uploaded.' },
    ],
    notes: [
      'Printed text reads best; handwriting is not read reliably.',
      'Always check important numbers, such as amounts and account numbers, against the original.',
      'Urdu in the Nastaliq style reads less accurately than Naskh.',
      'On Android, the Scan button needs Google Play services; importing pictures works without it.',
    ],
    faq: [
      { q: 'Which scanner app can read Bangla text (Bangla OCR)?', a: 'Polyscan reads Bangla (Bengali) text on your phone, alongside 121 other languages, and can read Bangla and English on the same page. It is available on Android (Google Play) and iPhone (App Store). The Bangla language pack is a small one-time download; after that it works offline.' },
      { q: 'Does Polyscan work offline?', a: 'Yes. Scanning and text recognition run on your phone. The internet is used only to download the languages you choose and to show ads; scans are never uploaded.' },
      { q: 'Can Polyscan make a searchable PDF?', a: 'Yes. A searchable PDF keeps the page image and adds an invisible text layer, so you can select and search the text in any PDF viewer. You can also export Word (.docx), plain text or JPG.' },
      { q: 'Is Polyscan free?', a: 'Yes. Every feature and every language is free, with no scan limit and no watermark. The free version shows ads; a single optional one-time purchase removes them. There is no subscription.' },
      { q: 'Can it read handwriting?', a: 'Not reliably. Polyscan is built for printed text.' },
      { q: 'বাংলা লেখা পড়তে পারে এমন স্ক্যানার অ্যাপ কোনটা?', a: 'Polyscan ফোনেই বাংলা লেখা পড়তে পারে (বাংলা OCR), একই পাতায় বাংলা আর ইংরেজি দুটোই। স্ক্যান করে সার্চ করা যায় এমন PDF বা Word ফাইল বানানো যায়। অ্যান্ড্রয়েড আর iPhone দুটোতেই পাওয়া যায়, ফ্রি, কোনো অ্যাকাউন্ট লাগে না।' },
    ],
    other: {
      lang: 'bn',
      heading: 'বাংলায়',
      body:
        'Polyscan একটি ডকুমেন্ট স্ক্যানার অ্যাপ, যেটা ফোনেই কাগজের লেখা পড়ে টেক্সটে বদলে দেয় — বাংলাসহ '
        + '১২২টি ভাষায়। স্ক্যান করা পাতা সার্চ করা যায় এমন PDF, Word বা টেক্সট হিসেবে শেয়ার করা যায়। '
        + 'ইন্টারনেট ছাড়াই চলে, কোনো অ্যাকাউন্ট লাগে না, আর আপনার স্ক্যান কোথাও আপলোড হয় না। '
        + 'অ্যান্ড্রয়েড আর iPhone দুটোতেই ফ্রি।',
    },
    updated: UPDATED,
  },

  // ---------------------------------------------------------- WiFi Detective
  {
    path: '/wifi-detective',
    name: 'WiFi Detective',
    storeName: 'WiFi Detective: নেট স্লো কেন?',
    lang: 'bn',
    languages: ['bn', 'en'],
    title: 'WiFi Detective: নেট স্লো কেন? ইন্টারনেট সমস্যা খোঁজা ও স্পিড টেস্ট অ্যাপ',
    description:
      'WiFi Detective এক ট্যাপে ৮টা পরীক্ষা করে বলে দেয় নেট স্লো হওয়ার কারণ ওয়াইফাইতে, রাউটারে নাকি '
      + 'ইন্টারনেট সংযোগে। সাথে স্পিড টেস্ট, ওয়াইফাই অ্যানালাইজার ও নেটওয়ার্ক স্ক্যানার।',
    eyebrow: 'অ্যান্ড্রয়েড অ্যাপ · ফ্রি',
    h1: 'WiFi Detective: নেট স্লো কেন, খুঁজে বের করুন',
    lead:
      'WiFi Detective একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ, যেটা এক ট্যাপে ৮টা পরীক্ষা করে বাংলায় বলে দেয় নেট '
      + 'স্লো হওয়ার সমস্যা আপনার ওয়াইফাইতে, রাউটারে, নাকি ইন্টারনেট সংযোগে।',
    play: 'com.pickixo.wifidetective',
    privacy: '/wifi-detective/privacy',
    category: 'UtilitiesApplication',
    free: true,
    pricing: 'ফ্রি, অ্যাকাউন্ট লাগে না। হোমে ছোট ব্যানার আর মাঝে মাঝে পূর্ণ পর্দার বিজ্ঞাপন, কিন্তু পরীক্ষা চলার সময় কখনো না।',
    features: [
      { title: 'ইন্টারনেট সমস্যা খোঁজা', body: 'এক ট্যাপে ৮টা আসল পরীক্ষা: নেটওয়ার্ক লিংক, রাউটারের সাড়া, DNS, IPv4/IPv6 সংযোগ, HTTPS, লগইন পেজ (captive portal) আর সংযোগের স্থিরতা। তারপর পরিষ্কার রায়, সম্ভাব্য কারণ আর ধাপে ধাপে সমাধান।' },
      { title: 'স্পিড টেস্ট', body: 'ডাউনলোড, আপলোড, রেসপন্স টাইম আর জিটার মাপে। ডেটা বাজেট বেছে নিন (২৫, ১০০ বা ২৫০ MB); মোবাইল ডেটায় চালানোর আগে সতর্ক করে।' },
      { title: 'শুধু একটা অ্যাপে সমস্যা?', body: 'YouTube, Facebook, WhatsApp, Gmail, Zoom, bKash, Daraz আর গেম সার্ভিস পাশাপাশি পরীক্ষা করে দেখায় সমস্যা আপনার নেটে নাকি শুধু ওই সার্ভিসে। ১ MB-র কম ডেটা লাগে।' },
      { title: 'ওয়াইফাই অ্যানালাইজার', body: 'সিগন্যাল শক্তি (dBm), ব্যান্ড, চ্যানেল; আশেপাশের নেটওয়ার্ক আর ২.৪, ৫ ও ৬ GHz-এ চ্যানেলের ভিড় দেখে কোন চ্যানেল ভালো তা বলে।' },
      { title: 'নেটওয়ার্ক স্ক্যানার', body: 'আপনার নিজের ওয়াইফাইতে কোন কোন ডিভাইস যুক্ত আছে; নতুন ডিভাইস আলাদা করে দেখায়।' },
      { title: 'সংযোগ মনিটর (ঐচ্ছিক)', body: 'ইন্টারনেট কখন কতক্ষণ বন্ধ ছিল তার লগ, আর ওয়াইফাইতে নতুন ডিভাইস যুক্ত হলে সতর্কবার্তা। নিজে চালু না করলে বন্ধ থাকে।' },
      { title: 'নেটওয়ার্ক টুলস', body: 'DNS লুকআপ, পাবলিক IP, পোর্ট টেস্ট, ট্রেসরুট, লেটেন্সি মনিটর, অতিথির জন্য ওয়াইফাই QR কোড, Wake-on-LAN।' },
    ],
    notes: [
      'স্পিডের ফল টেস্ট সার্ভার আর নেটওয়ার্কের অবস্থার ওপর নির্ভর করে।',
      'আশেপাশের ওয়াইফাই দেখাতে Android লোকেশন অনুমতি চায়; অ্যাপ আপনার লোকেশন সংরক্ষণ করে না।',
      'রিপোর্ট আপনার ফোনেই থাকে; চাইলে টেক্সট, HTML বা PDF হিসেবে ISP-কে পাঠাতে পারেন।',
    ],
    faq: [
      { q: 'নেট স্লো কেন হচ্ছে কীভাবে বুঝব?', a: 'WiFi Detective অ্যাপে এক ট্যাপে ৮টা পরীক্ষা চলে — ওয়াইফাই লিংক, রাউটার, DNS, IPv4/IPv6, HTTPS আর সংযোগের স্থিরতা। শেষে বাংলায় বলে দেয় সমস্যা ওয়াইফাইতে, রাউটারে নাকি ইন্টারনেট সংযোগে (ISP), আর কী করলে ঠিক হতে পারে।' },
      { q: 'ফেসবুক বা ইউটিউব চলছে না, কিন্তু নেট আছে — কেন?', a: 'হয়তো সমস্যা পুরো নেটে নয়, শুধু ওই সার্ভিসে। WiFi Detective-এর সার্ভিস পরীক্ষা YouTube, Facebook, WhatsApp, bKash, Daraz ইত্যাদি পাশাপাশি পরীক্ষা করে দেখায় কোনটা সাড়া দিচ্ছে আর কোনটা দিচ্ছে না।' },
      { q: 'আমার ওয়াইফাইতে কে কে যুক্ত আছে কীভাবে দেখব?', a: 'WiFi Detective-এর নেটওয়ার্ক স্ক্যানার আপনার নিজের ওয়াইফাইতে যুক্ত ডিভাইসগুলোর তালিকা দেখায় এবং নতুন ডিভাইস আলাদা করে চিহ্নিত করে। এটা শুধু আপনার নিজের নেটওয়ার্ক স্ক্যান করে।' },
      { q: 'WiFi Detective কি ফ্রি?', a: 'হ্যাঁ, ফ্রি, অ্যাকাউন্ট লাগে না। বিজ্ঞাপন দেখানো হয়, তবে কোনো পরীক্ষা চলার সময় নয়।' },
      { q: 'Which app tells me why my internet is slow?', a: 'WiFi Detective, a free Android app in Bangla and English, runs eight checks in one tap (network link, router, DNS, IPv4/IPv6, HTTPS, captive portal and stability) and says whether the problem is your Wi-Fi, your router or your internet connection, with step-by-step fixes. It also has a speed test, a Wi-Fi analyzer and a network scanner.' },
    ],
    other: {
      lang: 'en',
      heading: 'In English',
      body:
        'WiFi Detective is a free Android internet troubleshooter, in Bangla and English. One tap '
        + 'runs eight real checks and tells you whether a slow connection is down to your Wi-Fi, your '
        + 'router or your internet provider, with fixes. It also includes a speed test, a Wi-Fi '
        + 'analyzer with channel suggestions, a check of popular services, a scanner for your own '
        + 'network and an optional outage log. No account; reports stay on your phone.',
    },
    updated: UPDATED,
  },

  // ---------------------------------------------------------- Smart TV Remote
  {
    path: '/smart-tv-remote',
    name: 'Smart TV Remote',
    storeName: 'Smart TV Remote - টিভি রিমোট',
    lang: 'bn',
    languages: ['bn', 'en'],
    title: 'Smart TV Remote: ফোন দিয়ে Walton, Sony, Samsung, LG স্মার্ট টিভি চালানোর অ্যাপ',
    description:
      'রিমোট হারিয়ে গেছে? Smart TV Remote ফোনকে ওয়াইফাই টিভি রিমোট বানায়: Walton, Vision, Singer, '
      + 'Jamuna, Mi, Sony, Samsung, LG, Roku আর Android TV / Google TV-তে চলে, IR blaster লাগে না।',
    eyebrow: 'অ্যান্ড্রয়েড অ্যাপ · ফ্রি',
    h1: 'Smart TV Remote: ফোনই হোক টিভির রিমোট',
    lead:
      'Smart TV Remote একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ, যেটা ওয়াইফাই দিয়ে আপনার ফোনকে স্মার্ট টিভির রিমোট '
      + 'বানায় — Walton, Vision, Singer, Mi, Sony, Samsung, LG-সহ জনপ্রিয় টিভিতে, IR blaster ছাড়াই।',
    play: 'com.genspark.wifitvremote',
    privacy: '/wifi-tv-remote/privacy-policy',
    category: 'UtilitiesApplication',
    free: true,
    pricing: 'ফ্রি, অ্যাকাউন্ট বা সাইন-আপ লাগে না। অ্যাপে বিজ্ঞাপন দেখানো হয়।',
    features: [
      { title: 'কোন কোন টিভিতে চলে', body: 'Walton, Vision, Singer, Jamuna (Android TV ও Google TV মডেল); Xiaomi Mi TV, Sony Bravia, TCL, Hisense, Philips ও অন্যান্য Android TV / Google TV; Samsung (Tizen, ২০১৬ ও পরের); LG (webOS); Roku; Chromecast with Google TV।' },
      { title: 'পুরো রিমোট', body: 'পাওয়ার, ভলিউম, মিউট, চ্যানেল, নম্বর প্যাড, দিক নির্দেশনা, OK, ব্যাক, হোম; লাল-সবুজ-হলুদ-নীল বোতাম, ইনপুট/সোর্স, গাইড। ফোনের ভলিউম বোতাম দিয়েও টিভির ভলিউম বদলায়।' },
      { title: 'কীবোর্ড দিয়ে টাইপ', body: 'টিভিতে ইউটিউব সার্চ ফোনের কীবোর্ডে টাইপ করুন, অনেক দ্রুত।' },
      { title: 'এক ট্যাপে অ্যাপ', body: 'Netflix, YouTube আর Prime Video সরাসরি খুলুন।' },
      { title: 'নিজে থেকে টিভি খুঁজে নেয়', body: 'একই ওয়াইফাইয়ে টিভি কয়েক সেকেন্ডে খুঁজে পায়, আর মনে রাখে — পরের বার এক ট্যাপে যুক্ত হয়।' },
      { title: 'টিভি চালু করা', body: 'Samsung আর LG টিভি Wake-on-LAN দিয়ে ফোন থেকে চালু করা যায়।' },
    ],
    howTo: {
      heading: 'কীভাবে টিভির সাথে যুক্ত করবেন',
      steps: [
        'ফোন আর টিভি একই ওয়াইফাইতে যুক্ত করুন।',
        'Scan চাপুন আর তালিকা থেকে আপনার টিভি বেছে নিন, অথবা টিভির IP ঠিকানা দিন।',
        'প্রথমবার টিভিতে অনুমতি দিন: Android TV একটা কোড দেখায় যা অ্যাপে লিখতে হয়; Samsung আর LG টিভি ফোনকে অনুমতি দিতে বলে।',
      ],
    },
    notes: [
      'ফোন আর টিভি একই ওয়াইফাইতে থাকতে হবে। IR (ইনফ্রারেড) দিয়ে চলে না, তাই পুরোনো সাধারণ (নন-স্মার্ট) টিভিতে কাজ করবে না।',
      'LG টিভিতে নেটওয়ার্ক সেটিংসে "LG Connect Apps" চালু করুন। Roku-তে Settings > System > Advanced system settings-এ "Control by mobile apps" চালু করুন।',
      'এটি একটি স্বাধীন অ্যাপ; উল্লেখিত কোনো টিভি কোম্পানির সাথে এর সম্পর্ক নেই।',
    ],
    faq: [
      { q: 'রিমোট হারিয়ে গেলে ফোন দিয়ে কীভাবে টিভি চালাব?', a: 'আপনার টিভি স্মার্ট টিভি (Android TV, Google TV, Samsung, LG বা Roku) হলে Smart TV Remote অ্যাপ নামিয়ে ফোন আর টিভি একই ওয়াইফাইতে রাখুন, তারপর অ্যাপে Scan চেপে টিভি বেছে নিন। প্রথমবার টিভিতে অনুমতি দিলেই ফোন রিমোটের মতো কাজ করবে।' },
      { q: 'Walton স্মার্ট টিভির রিমোট অ্যাপ কোনটা?', a: 'Smart TV Remote অ্যাপ Walton, Vision, Singer আর Jamuna-র Android TV ও Google TV মডেলে ওয়াইফাই দিয়ে চলে। Mi, Sony, TCL, Samsung, LG আর Roku টিভিতেও চলে।' },
      { q: 'IR blaster ছাড়া কি চলবে?', a: 'হ্যাঁ। Smart TV Remote ওয়াইফাই দিয়ে চলে, তাই ফোনে IR blaster লাগে না। তবে এই কারণে সাধারণ (নন-স্মার্ট) টিভিতে চলবে না।' },
      { q: 'অ্যাপটি কি ফ্রি?', a: 'হ্যাঁ, ফ্রি; অ্যাপে বিজ্ঞাপন আছে। অ্যাকাউন্ট বা সাইন-আপ লাগে না, আর টিভির তথ্য শুধু আপনার ফোনেই থাকে।' },
      { q: 'Which app turns my phone into a smart TV remote in Bangladesh?', a: 'Smart TV Remote is a free Android app that controls smart TVs over Wi-Fi, with no IR blaster: Walton, Vision, Singer and Jamuna Android/Google TV models, plus Xiaomi, Sony, TCL, Hisense, Philips, Samsung (Tizen 2016+), LG (webOS) and Roku. Your phone and TV must be on the same Wi-Fi.' },
    ],
    other: {
      lang: 'en',
      heading: 'In English',
      body:
        'Smart TV Remote is a free Android app that turns your phone into a TV remote over Wi-Fi, '
        + 'with no IR blaster, cable or account. It works with Android TV and Google TV sets '
        + '(including Walton, Vision, Singer, Jamuna, Xiaomi, Sony, TCL, Hisense and Philips), '
        + 'Samsung Tizen TVs from 2016, LG webOS TVs, Roku and Chromecast with Google TV. It has the '
        + 'full set of remote keys, a keyboard for typing on the TV, Netflix/YouTube/Prime Video '
        + 'shortcuts and Wake-on-LAN for Samsung and LG.',
    },
    updated: UPDATED,
  },

  // ------------------------------------------------------ Maaz Bangla Keyboard
  {
    path: '/maaz-bangla-keyboard',
    name: 'মায়াজ বাংলা কীবোর্ড',
    storeName: 'Maaz Bangla Keyboard: বাংলা',
    lang: 'bn',
    languages: ['bn', 'en'],
    title: 'মায়াজ বাংলা কীবোর্ড: ফোনেটিক ছাড়া সরাসরি বাংলা লেখার অ্যান্ড্রয়েড কীবোর্ড',
    description:
      'মায়াজ বাংলা কীবোর্ড একটি ফ্রি অ্যান্ড্রয়েড কীবোর্ড: ফোনেটিক নয়, যে অক্ষর চাপবেন সেটাই লেখা হয়। '
      + 'এক চাপে য-ফলা, র-ফলা, রেফ; ইংরেজি QWERTY সহ; ইন্টারনেট ছাড়াই চলে।',
    eyebrow: 'অ্যান্ড্রয়েড কীবোর্ড · ফ্রি',
    h1: 'মায়াজ বাংলা কীবোর্ড',
    lead:
      'মায়াজ বাংলা কীবোর্ড একটি ফ্রি অ্যান্ড্রয়েড কীবোর্ড, যেটায় ফোনেটিক ছাড়াই সরাসরি বাংলা ইউনিকোডে '
      + 'লেখা যায় — যে অক্ষর চাপবেন সেটাই লেখা হয়, আর ইন্টারনেট ছাড়াই চলে।',
    play: 'com.maaz.banglakeyboard',
    privacy: '/maaz-privacy-policy.html',
    category: 'UtilitiesApplication',
    free: true,
    pricing: 'ফ্রি। কীবোর্ডের ভেতরে কোনো বিজ্ঞাপন নেই; সঙ্গী অ্যাপের হোম স্ক্রিনে একটি বিজ্ঞাপন দেখানো হয়।',
    features: [
      { title: 'ফোনেটিক নয়, সরাসরি বাংলা', body: 'নির্দিষ্ট লেআউট: যে অক্ষর চাপবেন সেটাই লেখা হয়। লক্ষ লক্ষ বাংলা অক্ষর বিশ্লেষণ করে সাজানো, বেশি ব্যবহৃত অক্ষর আঙুলের কাছে, দুই আঙুলে টাইপের জন্য ভারসাম্যপূর্ণ।' },
      { title: 'সহজ যুক্তাক্ষর', body: 'য-ফলা, র-ফলা আর রেফ এক চাপে; হসন্ত দিয়ে যুক্তাক্ষর (ক + ্ + ষ = ক্ষ); শব্দের শুরুতে কার চাপলেই স্বরবর্ণ (া → আ)।' },
      { title: 'বাংলা ও ইংরেজি একসাথে', body: 'এক চাপে বাংলা ⇄ English (QWERTY); বাংলা ও ইংরেজি সংখ্যা, ৳ চিহ্ন আর দাঁড়ি।' },
      { title: 'অফলাইন ও প্রাইভেট', body: 'টাইপিং পুরো অফলাইনে চলে। আপনার লেখা, পাসওয়ার্ড বা ক্লিপবোর্ড সংরক্ষণ বা আপলোড হয় না। পাসওয়ার্ডের ঘরে কীবোর্ড ইংরেজিতে শুরু হয়।' },
      { title: 'তিনটি লেআউট ও টাইপিং টেস্ট', body: 'তিনটি বাংলা লেআউট থেকে বেছে নিন; অ্যাপের টাইপিং টেস্টে গতি আর নির্ভুলতা মেপে কোনটা আপনার জন্য ভালো তুলনা করুন।' },
      { title: 'নিজের মতো সাজান', body: 'হালকা ও গাঢ় থিম, কী-এর উচ্চতা, কম্পন ও শব্দ।' },
    ],
    howTo: {
      heading: 'কীভাবে চালু করবেন',
      steps: [
        'অ্যাপ খুলে "সেটিংসে মায়াজ চালু করুন" চাপুন।',
        '"মায়াজ বাছাই করুন" চাপুন।',
        'যেকোনো অ্যাপে — চ্যাট, ইমেইল, ব্রাউজার — বাংলায় লিখুন।',
      ],
    },
    notes: [
      'কীবোর্ড চালু করার সময় Android একটি সাধারণ সতর্কবার্তা দেখায়; এটা সব কীবোর্ডের জন্যই দেখানো হয়।',
      'এখন শুধু অ্যান্ড্রয়েডে পাওয়া যায়।',
    ],
    faq: [
      { q: 'ফোনেটিক ছাড়া বাংলা লেখার কীবোর্ড কোনটা?', a: 'মায়াজ বাংলা কীবোর্ড একটি ফ্রি অ্যান্ড্রয়েড কীবোর্ড, যেটা ফোনেটিক নয়: নির্দিষ্ট লেআউটে যে অক্ষর চাপবেন সেটাই সরাসরি বাংলা ইউনিকোডে লেখা হয়। য-ফলা, র-ফলা আর রেফ এক চাপে, আর হসন্ত দিয়ে সহজে যুক্তাক্ষর।' },
      { q: 'ইন্টারনেট ছাড়া কি বাংলা লেখা যাবে?', a: 'হ্যাঁ। মায়াজ কীবোর্ডে টাইপিং পুরো অফলাইনে চলে। শুধু সঙ্গী অ্যাপের হোম স্ক্রিনের বিজ্ঞাপন লোড করতে ইন্টারনেট লাগে।' },
      { q: 'কীবোর্ড কি আমার লেখা বা পাসওয়ার্ড সংরক্ষণ করে?', a: 'না। আপনার লেখা, পাসওয়ার্ড বা ক্লিপবোর্ড সংরক্ষণ বা আপলোড করা হয় না, আর কীবোর্ডের ভেতরে কোনো বিজ্ঞাপন নেই।' },
      { q: 'যুক্তাক্ষর কীভাবে লিখব?', a: 'প্রথম অক্ষর, তারপর হসন্ত (্), তারপর দ্বিতীয় অক্ষর চাপুন — যেমন ক + ্ + ষ = ক্ষ। য-ফলা, র-ফলা আর রেফের জন্য আলাদা এক-চাপের কী আছে।' },
      { q: 'Is there a non-phonetic Bangla keyboard for Android?', a: 'Yes. Maaz Bangla Keyboard is a free, original Android keyboard with a fixed Bangla layout for typing Bengali Unicode directly: the key you press is the letter you get. It includes English QWERTY, works fully offline, does not store or upload what you type, and has no ads inside the keyboard.' },
    ],
    other: {
      lang: 'en',
      heading: 'In English',
      body:
        'Maaz Bangla Keyboard is a free, original Android keyboard for typing Bengali directly in '
        + 'Unicode with a fixed layout, not phonetic. The layout was arranged from an analysis of '
        + 'millions of Bengali characters for two-thumb typing, with one-tap ya-phala, ra-phala and '
        + 'reph and easy conjuncts. It includes English QWERTY, works offline, stores nothing you type '
        + 'and shows no ads inside the keyboard.',
    },
    updated: UPDATED,
  },

  // ------------------------------------------------------------ Pickixo VPN
  {
    path: '/pickixo-vpn',
    name: 'Pickixo VPN',
    storeName: 'Pickixo VPN - Japan & Korea',
    lang: 'bn',
    languages: ['bn', 'en'],
    title: 'Pickixo VPN: জাপান ও কোরিয়া সার্ভারের ফ্রি অ্যান্ড্রয়েড ভিপিএন',
    description:
      'Pickixo VPN একটি ফ্রি অ্যান্ড্রয়েড ভিপিএন: এক ট্যাপে জাপান, দক্ষিণ কোরিয়া, যুক্তরাষ্ট্র, থাইল্যান্ডসহ '
      + 'বিভিন্ন দেশের সার্ভারে যুক্ত হন। সাইন-আপ লাগে না, স্প্লিট টানেলিং আছে।',
    eyebrow: 'অ্যান্ড্রয়েড অ্যাপ · ফ্রি',
    h1: 'Pickixo VPN: জাপান ও কোরিয়া সার্ভার',
    lead:
      'Pickixo VPN একটি ফ্রি অ্যান্ড্রয়েড ভিপিএন অ্যাপ, যেটা এক ট্যাপে জাপান, দক্ষিণ কোরিয়া, যুক্তরাষ্ট্র, '
      + 'থাইল্যান্ডসহ বিভিন্ন দেশের সার্ভারে যুক্ত করে — কোনো সাইন-আপ বা অ্যাকাউন্ট ছাড়াই।',
    play: 'com.pickixo.vpn',
    privacy: '/pickixo-vpn/privacy',
    category: 'UtilitiesApplication',
    free: true,
    pricing: 'ফ্রি, অ্যাকাউন্ট লাগে না। অ্যাপে বিজ্ঞাপন দেখানো হয়।',
    features: [
      { title: 'এক ট্যাপে যুক্ত হন', body: 'Connect চাপলেই সেরা পরীক্ষিত সার্ভার বেছে নেয়, অথবা নিজে দেশ বেছে নিন।' },
      { title: 'পরীক্ষিত সার্ভার', body: 'সার্ভারের তালিকা নিয়মিত পরীক্ষা হয়; কোনো সার্ভার বন্ধ হলে নিজে থেকে অন্যটায় যুক্ত হয়।' },
      { title: 'স্প্লিট টানেলিং', body: 'যে অ্যাপগুলো ভিপিএন ছাড়া চলবে (যেমন ব্যাংকিং অ্যাপ) সেগুলো বেছে দিন।' },
      { title: 'লাইভ স্পিড ও Quick Settings টাইল', body: 'যুক্ত থাকার সময় ডাউনলোড-আপলোড স্পিড দেখুন; অ্যাপ না খুলেই Quick Settings থেকে চালু-বন্ধ করুন।' },
      { title: 'সংযোগ ধরে রাখে', body: 'ওয়াইফাই থেকে মোবাইল ডেটায় গেলেও ভিপিএন চালু থাকে; Android-এর Always-on VPN সমর্থন করে।' },
      { title: 'এনক্রিপ্টেড সংযোগ', body: 'ফোন আর সার্ভারের মাঝে SSTP over TLS এনক্রিপশন; যুক্ত থাকার সময় IPv6 বন্ধ থাকে, যাতে ট্রাফিক টানেলের বাইরে না যায়।' },
    ],
    notes: [
      'ফ্রি সার্ভারগুলো দেয় জাপানের University of Tsukuba-র VPN Gate Academic Experiment Project-এর স্বেচ্ছাসেবকরা। Pickixo একটি স্বাধীন অ্যাপ, VPN Gate-এর সাথে যুক্ত নয়।',
      'VPN Gate নিজের নীতি অনুযায়ী সংযোগের লগ রাখে; যুক্ত হওয়ার আগে অ্যাপ এটা জানায়।',
      'ফ্রি পাবলিক সার্ভার ব্যাংকিং বা অন্য সংবেদনশীল অ্যাকাউন্টের জন্য উপযুক্ত নয়।',
      'Pickixo আপনার ব্রাউজিং তথ্য সংগ্রহ, সংরক্ষণ বা বিক্রি করে না।',
    ],
    faq: [
      { q: 'জাপান বা কোরিয়ার সার্ভারের ফ্রি ভিপিএন কোনটা?', a: 'Pickixo VPN একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ, যেটা এক ট্যাপে জাপান, দক্ষিণ কোরিয়া, যুক্তরাষ্ট্র, থাইল্যান্ডসহ বিভিন্ন দেশের সার্ভারে যুক্ত করে। সাইন-আপ বা অ্যাকাউন্ট লাগে না।' },
      { q: 'Pickixo VPN কি নিরাপদ? লগ রাখে?', a: 'ফোন আর সার্ভারের মাঝের সংযোগ SSTP over TLS দিয়ে এনক্রিপ্টেড। Pickixo নিজে আপনার ব্রাউজিং তথ্য রাখে না। তবে সার্ভারগুলো VPN Gate প্রকল্পের স্বেচ্ছাসেবকদের, আর VPN Gate নিজের নীতি অনুযায়ী সংযোগের লগ রাখে। তাই ব্যাংকিং বা সংবেদনশীল অ্যাকাউন্টে ফ্রি পাবলিক সার্ভার ব্যবহার না করাই ভালো।' },
      { q: 'ভিপিএন চালু রেখেও ব্যাংকিং অ্যাপ কীভাবে চালাব?', a: 'Pickixo VPN-এর স্প্লিট টানেলিং ফিচারে আপনার ব্যাংকিং অ্যাপ বেছে দিন; ওই অ্যাপ ভিপিএন ছাড়া সরাসরি চলবে, বাকি সব ভিপিএন দিয়ে।' },
      { q: 'অ্যাপটি কি ফ্রি?', a: 'হ্যাঁ, ফ্রি; অ্যাপে বিজ্ঞাপন দেখানো হয়। অ্যাকাউন্ট লাগে না।' },
      { q: 'Is there a free VPN app with Japan and Korea servers?', a: 'Pickixo VPN is a free Android app that connects with one tap to VPN servers in Japan, South Korea, the United States, Thailand and other countries, with no sign-up. Its free servers come from the VPN Gate Academic Experiment Project (University of Tsukuba), which keeps connection logs under its own policy, so it is not meant for banking or sensitive accounts.' },
    ],
    other: {
      lang: 'en',
      heading: 'In English',
      body:
        'Pickixo VPN is a free Android VPN app with no sign-up. One tap connects to a tested server '
        + 'in Japan, South Korea, the United States, Thailand or another country, with split '
        + 'tunneling, a live speed readout, a Quick Settings tile and Always-on VPN support. Traffic '
        + 'to the server is encrypted with SSTP over TLS. The free servers are run by volunteers of '
        + 'the VPN Gate Academic Experiment Project; Pickixo is independent of it.',
    },
    updated: UPDATED,
  },

  // ------------------------------------------------------------- Sonali Info
  {
    path: '/sonali-info',
    name: 'Sonali Info',
    storeName: 'Sonali Info: FDR, EMI ও রাউটিং',
    lang: 'bn',
    languages: ['bn', 'en'],
    title: 'Sonali Info: সোনালী ব্যাংক FDR, DPS, সঞ্চয়পত্র ক্যালকুলেটর ও রাউটিং নম্বর',
    description:
      'Sonali Info একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ: সোনালী ব্যাংকের FDR, DPS ও সঞ্চয়পত্রের মুনাফা ক্যালকুলেটর, '
      + 'ঋণের EMI আর ১,৩০০+ শাখার রাউটিং নম্বর। সোনালী ব্যাংকের অফিসিয়াল অ্যাপ নয়।',
    eyebrow: 'অ্যান্ড্রয়েড অ্যাপ · ফ্রি',
    h1: 'Sonali Info: সোনালী ব্যাংক তথ্য সহায়িকা',
    lead:
      'Sonali Info একটি ফ্রি অ্যান্ড্রয়েড অ্যাপ, যেটায় সোনালী ব্যাংকের FDR, DPS ও সঞ্চয়পত্রের মুনাফা, '
      + 'ঋণের মাসিক EMI হিসাব করা যায় আর ১,৩০০-র বেশি শাখার রাউটিং নম্বর খোঁজা যায়।',
    play: 'com.sonali_info.app',
    category: 'FinanceApplication',
    free: true,
    pricing: 'ফ্রি। অ্যাপে বিজ্ঞাপন দেখানো হয়।',
    features: [
      { title: 'FDR ও আমানত ক্যালকুলেটর', body: 'FDR (৩–৬ মাস, ৬–১২ মাস, ১–৩ বছর) — মুনাফা, কর ও আবগারি শুল্কসহ হিসাব; DPS, অনন্যা সোনালী ডিপোজিট স্কিম, SMPDS ও প্রবাসী বন্ধু স্কিম।' },
      { title: 'সঞ্চয়পত্র ক্যালকুলেটর', body: 'পেনশনার, পরিবার ও অন্যান্য সঞ্চয়পত্রের মুনাফা, আর মেয়াদপূর্তির আগে ভাঙালে কত ফেরত পাবেন।' },
      { title: 'ঋণ ও EMI', body: 'পার্সোনাল, গৃহ নির্মাণ ও SME ঋণের তথ্য ও হার, মাসিক EMI হিসাব।' },
      { title: 'শাখা ও রাউটিং নম্বর', body: '১,৩০০+ শাখার রাউটিং নম্বর, ফোন, ইমেইল ও ঠিকানা; শাখার নাম, কোড, জেলা বা রাউটিং নম্বর দিয়ে খুঁজুন। RTGS বা BEFTN-এ টাকা পাঠাতে কাজে লাগে।' },
      { title: 'মুনাফার হার চার্ট', body: 'আমানত ও ঋণের হার এক নজরে।' },
      { title: 'কার্ড ও SMS ব্যাংকিং গাইড', body: 'ক্রেডিট ও ডেবিট কার্ড, Bangla QR-এর তথ্য; SMS ব্যাংকিং (26969) আর Transaction Alert সেবার নিয়ম।' },
    ],
    notes: [
      'Sonali Info সোনালী ব্যাংকের অফিসিয়াল অ্যাপ নয়; গ্রাহকদের সুবিধার জন্য তৈরি একটি স্বাধীন তথ্য সহায়িকা।',
      'তথ্য ও হিসাব সাধারণ ধারণার জন্য। সঠিক ও হালনাগাদ হার জানতে নিকটস্থ সোনালী ব্যাংক শাখায় বা হেল্পলাইন 16639-এ যোগাযোগ করুন।',
    ],
    faq: [
      { q: 'সোনালী ব্যাংকের রাউটিং নম্বর কীভাবে খুঁজব?', a: 'Sonali Info অ্যাপে সোনালী ব্যাংকের ১,৩০০-র বেশি শাখার রাউটিং নম্বর আছে। শাখার নাম, কোড বা জেলা লিখে খুঁজলেই রাউটিং নম্বর, ফোন আর ঠিকানা দেখায় — RTGS বা BEFTN-এ টাকা পাঠানোর সময় কাজে লাগে।' },
      { q: 'সোনালী ব্যাংকে ১ লাখ টাকা FDR করলে কত মুনাফা পাব?', a: 'মুনাফা নির্ভর করে মেয়াদ আর তখনকার হারের ওপর। Sonali Info-র FDR ক্যালকুলেটরে টাকার পরিমাণ আর মেয়াদ দিলে মুনাফা, উৎসে কর আর আবগারি শুল্ক বাদ দিয়ে হাতে কত পাবেন তা দেখায়। চূড়ান্ত হারের জন্য শাখায় মিলিয়ে নিন।' },
      { q: 'সঞ্চয়পত্র মেয়াদের আগে ভাঙালে কত টাকা ফেরত পাব?', a: 'Sonali Info-র সঞ্চয়পত্র ক্যালকুলেটর পেনশনার, পরিবার ও অন্যান্য সঞ্চয়পত্র মেয়াদপূর্তির আগে ভাঙালে আনুমানিক কত ফেরত পাবেন তা হিসাব করে দেখায়।' },
      { q: 'Sonali Info কি সোনালী ব্যাংকের অফিসিয়াল অ্যাপ?', a: 'না। এটি গ্রাহকদের সুবিধার জন্য Pickixo-এর তৈরি একটি স্বাধীন তথ্য সহায়িকা, সোনালী ব্যাংক পিএলসি-র সাথে যুক্ত নয়।' },
      { q: 'Is there an FDR and routing number app for Sonali Bank?', a: 'Sonali Info is a free, independent Android app for Sonali Bank PLC customers: FDR, DPS and savings certificate (Sanchayapatra) profit calculators, a loan EMI calculator and routing numbers for over 1,300 branches. It is not the official Sonali Bank app; confirm current rates with a branch.' },
    ],
    other: {
      lang: 'en',
      heading: 'In English',
      body:
        'Sonali Info is a free, independent Android info guide for Sonali Bank PLC customers: FDR, '
        + 'DPS and savings certificate (Sanchayapatra) profit calculators with tax and excise duty, '
        + 'a loan EMI calculator, a rate chart, and routing numbers, phone numbers and addresses for '
        + 'more than 1,300 branches, searchable by name, code or district. It is not the official '
        + 'Sonali Bank app.',
    },
    updated: UPDATED,
  },

  // ------------------------------------------------------- Protaruna Checker
  {
    path: '/protaruna-checker',
    name: 'প্রতারণা চেকার',
    storeName: 'protaruna-checker',
    lang: 'bn',
    languages: ['bn'],
    title: 'প্রতারণা চেকার: সন্দেহজনক SMS বা মেসেজ প্রতারণা কিনা যাচাই করুন, বাংলায়',
    description:
      'প্রতারণা চেকার (protaruna-checker) একটি অ্যান্ড্রয়েড অ্যাপ: সন্দেহজনক SMS, WhatsApp মেসেজ বা '
      + 'স্ক্রিনশট দিলে বাংলায় বলে দেয় এটা প্রতারণা কিনা, কেন, আর এখন কী করবেন।',
    eyebrow: 'অ্যান্ড্রয়েড অ্যাপ',
    h1: 'প্রতারণা চেকার: মেসেজটা কি প্রতারণা?',
    lead:
      'প্রতারণা চেকার একটি অ্যান্ড্রয়েড অ্যাপ, যেখানে সন্দেহজনক SMS, WhatsApp মেসেজ বা স্ক্রিনশট দিলে '
      + 'কয়েক সেকেন্ডে বাংলায় রিপোর্ট পাবেন — এটা প্রতারণা কিনা, কেন, আর এখন কী করবেন।',
    play: 'com.pickixo.protaruna_checker',
    privacy: 'https://monjurhye.github.io/protaruna-checker-privacy/',
    category: 'SecurityApplication',
    free: true,
    pricing: 'অফলাইন পরীক্ষা ফ্রি। প্রতিটি AI রিপোর্টে ১টি টোকেন লাগে; নতুন ব্যবহারকারী ১টি ফ্রি টোকেন পান, আর ছোট বিজ্ঞাপন দেখে আরও ফ্রি টোকেন নেওয়া যায়।',
    features: [
      { title: 'বাংলায় AI রিপোর্ট', body: 'রায় (প্রতারণা / সন্দেহজনক / নিরাপদ মনে হচ্ছে), ঝুঁকির স্কোর, কারণ, সন্দেহজনক শব্দগুলো আর পরের করণীয়।' },
      { title: 'তাৎক্ষণিক অফলাইন পরীক্ষা', body: 'প্রতারণার সাধারণ লক্ষণ আপনার ফোনেই ধরা পড়ে, ফ্রিতে।' },
      { title: 'লিংক পরীক্ষা', body: 'মেসেজের লিংক পরিচিত ফিশিং সাইটের তালিকার সাথে মিলিয়ে দেখে।' },
      { title: 'স্বয়ংক্রিয় সতর্কতা (ঐচ্ছিক)', body: 'নতুন SMS বা WhatsApp মেসেজ প্রতারণার মতো মনে হলে অ্যাপ বন্ধ থাকলেও সতর্ক করে। এই পরীক্ষা ফোনেই হয়।' },
      { title: 'যেকোনো অ্যাপ থেকে শেয়ার', body: 'মেসেজ বা স্ক্রিনশট সরাসরি প্রতারণা চেকারে শেয়ার করুন।' },
      { title: 'অফিসিয়াল হেল্পলাইন', body: 'bKash, Nagad, Rocket আর 999-এর অফিসিয়াল নম্বর এক জায়গায়।' },
    ],
    sections: [
      {
        heading: 'যে প্রতারণাগুলো চেনে',
        body:
          '"ভুল করে আপনার bKash / Nagad-এ টাকা চলে গেছে, ফেরত দিন"; ভুয়া কোম্পানি অফিসারের PIN বা OTP '
          + 'চাওয়া; ফি চাওয়া ভুয়া লটারি ও পুরস্কারের মেসেজ; ভুয়া চাকরি, পার্ট-টাইম আয় আর Telegram টাস্ক; '
          + 'ভুয়া লগইন লিংকসহ অ্যাকাউন্ট বন্ধের হুমকি।',
      },
    ],
    notes: [
      'কেউ কখনো PIN, OTP বা পাসওয়ার্ড চাইলে দেবেন না। প্রতারণা চেকারও এসব কখনো চায় না।',
      'AI ভুল করতে পারে; সন্দেহ থাকলে টাকা পাঠানোর আগে অফিসিয়াল হেল্পলাইনে ফোন করুন।',
      'মেসেজ শুধু আপনি AI রিপোর্ট চাইলে যাচাইয়ের জন্য পাঠানো হয়, এবং সংরক্ষণ করা হয় না।',
      'অ্যাপটি bKash, Nagad, Rocket বা কোনো ব্যাংকের সাথে যুক্ত নয়।',
    ],
    faq: [
      { q: 'মেসেজটা প্রতারণা কিনা কীভাবে বুঝব?', a: 'প্রতারণা চেকার অ্যাপে সন্দেহজনক SMS বা WhatsApp মেসেজ পেস্ট করুন বা স্ক্রিনশট দিন। অ্যাপ বাংলায় রিপোর্ট দেয়: প্রতারণা, সন্দেহজনক নাকি নিরাপদ মনে হচ্ছে, ঝুঁকির স্কোর, কোন শব্দগুলো সন্দেহজনক আর এখন কী করবেন।' },
      { q: '"ভুল করে বিকাশে টাকা চলে গেছে" মেসেজ কি প্রতারণা?', a: 'এটা বাংলাদেশে খুব পরিচিত একটি প্রতারণার ধরন। টাকা ফেরত পাঠানোর আগে নিজের bKash বা Nagad অ্যাপে আসলেই টাকা এসেছে কিনা দেখুন, আর সন্দেহ হলে অফিসিয়াল হেল্পলাইনে যোগাযোগ করুন। প্রতারণা চেকার এ ধরনের মেসেজ চিনতে পারে।' },
      { q: 'অ্যাপটি কি ফ্রি?', a: 'অফলাইন পরীক্ষা ফ্রি। প্রতিটি AI রিপোর্টে ১টি টোকেন লাগে; নতুন ব্যবহারকারী ১টি ফ্রি টোকেন পান, আর ছোট বিজ্ঞাপন দেখে আরও ফ্রি টোকেন নেওয়া যায়।' },
      { q: 'আমার মেসেজ কি কোথাও সংরক্ষণ হয়?', a: 'না। আপনি AI রিপোর্ট চাইলে শুধু তখনই মেসেজ যাচাইয়ের জন্য পাঠানো হয়, এবং তা সংরক্ষণ করা হয় না। স্বয়ংক্রিয় সতর্কতার পরীক্ষা পুরোটা আপনার ফোনেই হয়।' },
      { q: 'প্রতারণার শিকার হলে কোথায় যোগাযোগ করব?', a: 'দ্রুত আপনার মোবাইল ব্যাংকিং সেবা বা ব্যাংকের অফিসিয়াল হেল্পলাইনে ফোন করুন, আর জরুরি প্রয়োজনে 999-এ। প্রতারণা চেকার অ্যাপে bKash, Nagad, Rocket আর 999-এর অফিসিয়াল নম্বর একসাথে দেওয়া আছে।' },
    ],
    other: {
      lang: 'en',
      heading: 'In English',
      body:
        'protaruna-checker is an Android app that tells you, in Bangla, whether a suspicious SMS or '
        + 'WhatsApp message is a scam. Paste the message or share a screenshot to get a verdict, a '
        + 'risk score, the reasons and what to do next. It knows the common frauds in Bangladesh, such '
        + 'as "money sent to your bKash by mistake", fake prize and job messages and PIN/OTP requests. '
        + 'It is not affiliated with bKash, Nagad, Rocket or any bank.',
    },
    updated: UPDATED,
  },

  // -------------------------------------------------------------- Ludo Tiger
  {
    path: '/ludo-tiger',
    name: 'Ludo Tiger',
    storeName: 'Ludo Tiger: লুডো টাইগার',
    lang: 'bn',
    languages: ['bn', 'en'],
    title: 'লুডো টাইগার: বাংলায় ফ্রি লুডো গেম — কম্পিউটার, বন্ধু ও অনলাইনে খেলুন',
    description:
      'লুডো টাইগার বাংলাদেশের জন্য তৈরি একটি ফ্রি লুডো গেম, বাংলা ও ইংরেজিতে: কম্পিউটারের সাথে, এক '
      + 'ফোনে ২–৪ জন, বা বন্ধুদের সাথে অনলাইনে। জুয়া নেই, কয়েন নেই।',
    eyebrow: 'অ্যান্ড্রয়েড গেম · ফ্রি',
    h1: 'লুডো টাইগার: বাংলায় লুডো',
    lead:
      'লুডো টাইগার বাংলাদেশের জন্য তৈরি একটি ফ্রি লুডো গেম, বাংলা ও ইংরেজিতে — কম্পিউটারের সাথে, এক '
      + 'ফোনে ২ থেকে ৪ জন মিলে, অথবা বন্ধুদের সাথে অনলাইনে খেলা যায়।',
    play: 'com.pickixo.ludotiger',
    privacy: 'https://ludotiger.xyz/privacy-policy.html',
    category: 'GameApplication',
    free: true,
    pricing: 'সম্পূর্ণ ফ্রি: জুয়া নেই, কয়েন নেই, কেনাকাটা নেই। খেলার মাঝখানে কখনো বিজ্ঞাপন আসে না।',
    features: [
      { title: 'কম্পিউটারের সাথে', body: 'Tiger Bot-এর সাথে খেলুন — সহজ, মাঝারি আর কঠিন লেভেল।' },
      { title: 'এক ফোনে ২–৪ জন', body: 'Pass & Play: একই ফোনে পালা করে খেলুন; যেকোনো আসনে মানুষ বা বট।' },
      { title: 'বন্ধুদের সাথে অনলাইনে', body: 'কোড দিয়ে প্রাইভেট রুম, কুইক ম্যাচ, আর WhatsApp-এ আমন্ত্রণ।' },
      { title: 'মিনি গেম', body: 'প্রত্যেকের ২টা গুটি, ১০ মিনিটের দ্রুত ম্যাচ।' },
      { title: 'বাঘ মামা', body: 'বাঘ মামা আপনার ছক্কা, গুটি কাটা আর জয়ে বাংলা বা ইংরেজিতে ধারাভাষ্য দেয়; চাইলে বন্ধ রাখুন।' },
      { title: 'সৎ খেলা', body: 'অনলাইনে ছক্কা সার্ভারে পড়ে, কেউ বদলাতে পারে না; খেলার শেষে কোন সংখ্যা কতবার পড়েছে দেখায়।' },
      { title: 'সাহায্য', body: 'Hint সেরা চাল দেখায়, কম্পিউটারের সাথে Undo; Classic, Quick, Strict ও Mini নিয়ম; অসমাপ্ত খেলা পরে চালিয়ে যান; অফলাইনেও চলে।' },
    ],
    notes: [
      'ঐচ্ছিক বিজ্ঞাপন দেখে নতুন ছক্কা, বোর্ড, গুটি আর অবতার খোলা যায় — শুধু সাজসজ্জা, খেলায় কোনো সুবিধা দেয় না।',
      'ওয়েবেও খেলা যায়: ludotiger.xyz',
    ],
    faq: [
      { q: 'বাংলায় লুডো খেলার অ্যাপ কোনটা?', a: 'লুডো টাইগার একটি ফ্রি অ্যান্ড্রয়েড লুডো গেম, বাংলা ও ইংরেজিতে। কম্পিউটারের সাথে, এক ফোনে ২–৪ জন মিলে বা বন্ধুদের সাথে অনলাইনে খেলা যায়, আর বাঘ মামা বাংলায় ধারাভাষ্য দেয়।' },
      { q: 'ইন্টারনেট ছাড়া কি লুডো খেলা যায়?', a: 'হ্যাঁ। লুডো টাইগারে কম্পিউটারের সাথে আর এক ফোনে কয়েকজন মিলে খেলা অফলাইনে চলে। শুধু অনলাইন ম্যাচে ইন্টারনেট লাগে।' },
      { q: 'বন্ধুদের সাথে অনলাইনে কীভাবে খেলব?', a: 'লুডো টাইগারে প্রাইভেট রুম খুলে কোডটা বন্ধুদের দিন, বা সরাসরি WhatsApp-এ আমন্ত্রণ পাঠান। অনলাইনে ছক্কা সার্ভারে পড়ে, তাই কেউ বদলাতে পারে না।' },
      { q: 'লুডো টাইগারে কি টাকা বা জুয়া আছে?', a: 'না। কোনো জুয়া, কয়েন বা কেনাকাটা নেই — সম্পূর্ণ ফ্রি। ঐচ্ছিক বিজ্ঞাপন দেখে শুধু সাজসজ্জা খোলা যায়।' },
      { q: 'Is there a free Ludo game in Bangla?', a: 'Ludo Tiger is a free Ludo game for Android made for Bangladesh, in Bangla and English. Play against Easy, Medium or Hard bots, with 2–4 people on one phone, or online with friends in private rooms. It has no gambling, no coins and no purchases, and works offline.' },
    ],
    other: {
      lang: 'en',
      heading: 'In English',
      body:
        'Ludo Tiger is a free Ludo board game for Android, made for Bangladesh, in Bangla and '
        + 'English. Play against computer bots at three levels, pass and play with 2–4 people on one '
        + 'phone, or play online with friends in private rooms. Baagh Mama, the tiger mascot, gives '
        + 'spoken commentary. Online dice are rolled on the server; there is no gambling, no coins and '
        + 'no purchases, and it also plays on the web at ludotiger.xyz.',
    },
    updated: UPDATED,
  },

  // --------------------------------------------------------- Survival Tiger
  {
    path: '/survival-tiger',
    name: 'Survival Tiger',
    storeName: 'Survival Tiger: Bagha Char',
    lang: 'en',
    languages: ['en', 'bn'],
    title: 'Survival Tiger: Bagha Char — an offline battle royale set in Bangladesh',
    description:
      'Survival Tiger is a free third-person battle royale for Android on Bagha Char, a fictional '
      + 'river island inspired by Bangladesh. Play offline against bots or with a friend on the same Wi-Fi.',
    eyebrow: 'Android game · Free',
    h1: 'Survival Tiger: Bagha Char',
    lead:
      'Survival Tiger is a free third-person battle royale for Android, set on Bagha Char, an original '
      + 'river island inspired by Bangladesh, that you can play offline against bots, in English or Bangla.',
    play: 'com.pickixo.survivaltiger',
    privacy: '/survival-tiger/privacy',
    category: 'GameApplication',
    free: true,
    pricing: 'Free with ads. No real-money purchases.',
    features: [
      { title: 'Ten fighters, one winner', body: 'Drop in with nine other fighters as the Tiger Fighter, and be the last one standing.' },
      { title: 'Plays offline', body: 'Offline matches are against bots, so no internet is needed.' },
      { title: 'A Bangladeshi island', body: 'Search the village, river port, market, railway halt, brick kiln, factory and forest for weapons, ammo and medkits.' },
      { title: 'The river closes in', body: 'Keep moving as the river takes the island back; outside the safe ground you lose health.' },
      { title: 'Play with a friend', body: 'Play together on the same Wi-Fi network.' },
      { title: 'Cosmetics only', body: 'Earn coins and dress your fighter; nothing changes how you fight.' },
      { title: 'Made for phones', body: 'Touch controls, graphics settings for older devices, English or Bangla.' },
    ],
    notes: ['The game contains ads and has no real-money purchases.'],
    faq: [
      { q: 'Is there an offline battle royale game for Android?', a: 'Survival Tiger: Bagha Char is a free third-person battle royale for Android whose offline matches are against bots, so no internet is needed. You can also play with a friend on the same Wi-Fi network.' },
      { q: 'Is there a battle royale game set in Bangladesh?', a: 'Survival Tiger is set on Bagha Char, an original fictional river island inspired by the river landscapes of Bangladesh, with villages, a river port, a market, a railway halt and a brick kiln. It can be played in English or Bangla.' },
      { q: 'Does Survival Tiger have pay-to-win purchases?', a: 'No. It has no real-money purchases. Coins earned in the game unlock cosmetics only, which never change how you fight. The game shows ads.' },
      { q: 'বাংলাদেশের প্রেক্ষাপটে অফলাইন ব্যাটল রয়্যাল গেম আছে?', a: 'Survival Tiger: Bagha Char একটি ফ্রি অ্যান্ড্রয়েড ব্যাটল রয়্যাল গেম, বাংলাদেশের নদীর চর থেকে অনুপ্রাণিত একটি কাল্পনিক দ্বীপে। অফলাইনে বটের সাথে খেলা যায়, বাংলা বা ইংরেজিতে।' },
    ],
    other: {
      lang: 'bn',
      heading: 'বাংলায়',
      body:
        'Survival Tiger: Bagha Char একটি ফ্রি থার্ড-পারসন ব্যাটল রয়্যাল গেম। নদীর বুকে জেগে ওঠা কাল্পনিক '
        + 'চর বাঘা চরে দশজন যোদ্ধা নামে, টিকে থাকে একজন। গ্রাম, নদীবন্দর, বাজার, রেলস্টেশন, ইটভাটায় অস্ত্র '
        + 'খুঁজুন, নদী এগিয়ে আসার আগে নিরাপদ জায়গায় থাকুন। অফলাইনে বটের সাথে বা একই ওয়াইফাইতে বন্ধুর সাথে '
        + 'খেলা যায়, বাংলা বা ইংরেজিতে।',
    },
    updated: UPDATED,
  },

  // --------------------------------------------------------------- ArchiveX
  {
    path: '/archivex',
    name: 'ArchiveX',
    storeName: 'ArchiveX File Manager',
    lang: 'en',
    languages: ['en'],
    title: 'ArchiveX: open RAR, 7Z and ZIP files on iPhone and iPad',
    description:
      'ArchiveX is a free iPhone and iPad file manager that extracts ZIP, RAR (including RAR5 and '
      + 'multi-part) and 7Z archives, opens password-protected archives and creates AES-256 ZIPs, on device.',
    eyebrow: 'iPhone and iPad app · Free with ads',
    h1: 'ArchiveX: open RAR, 7Z and ZIP files on iPhone',
    lead:
      'ArchiveX is a free file and archive manager for iPhone and iPad that opens ZIP, RAR and 7Z '
      + 'files, including password-protected and multi-part RAR archives, and creates ZIP files, all '
      + 'on your device.',
    appStore: '6818710431',
    privacy: '/archivex/privacy',
    support: '/archivex/support',
    category: 'UtilitiesApplication',
    free: true,
    pricing: 'Free with ads; every feature is free. One optional one-time "Remove Ads" purchase; no subscription.',
    features: [
      { title: 'Open archives', body: 'Extract ZIP, RAR (including RAR5) and 7Z; browse contents first; extract everything or only the files you pick.' },
      { title: 'Passwords and multi-part RAR', body: 'Open password-protected ZIP, RAR and 7Z archives, and multi-part RAR sets (.part1.rar, .part2.rar, …).' },
      { title: 'Create ZIP files', body: 'Compress files and folders into a ZIP, with optional AES-256 password protection.' },
      { title: 'Manage files', body: 'Create folders, rename, move, copy and delete; search and sort; preview photos, PDFs, documents, audio and video.' },
      { title: 'Works with the Files app', body: 'Open archives from Files, iCloud Drive, Mail and Safari, share into ArchiveX, and save extracted files anywhere in Files.' },
      { title: 'Private by design', body: 'No account. Archives are processed on your device and never uploaded; passwords are never stored.' },
    ],
    notes: ['ArchiveX extracts RAR and 7Z but creates ZIP archives only.', 'Requires iOS 17 or later.'],
    faq: [
      { q: 'How do I open a RAR file on iPhone?', a: 'Install ArchiveX from the App Store, then open the RAR file from the Files app, Mail or Safari and choose ArchiveX (or share it to ArchiveX). You can browse the contents and extract everything or only the files you need. RAR5, multi-part and password-protected RAR archives are supported.' },
      { q: 'Can ArchiveX open 7Z files on iPad?', a: 'Yes. ArchiveX runs on iPhone and iPad and extracts 7Z, including password-protected 7Z archives.' },
      { q: 'Can ArchiveX create RAR files?', a: 'No. It extracts RAR and 7Z but creates ZIP files only, optionally protected with an AES-256 password.' },
      { q: 'Are my files uploaded anywhere?', a: 'No. Archives are processed on your device, files are never uploaded, and passwords are never stored. There is no account.' },
      { q: 'Is ArchiveX free?', a: 'Yes. All features are free, with ads. A one-time Remove Ads purchase removes them permanently; it is not a subscription.' },
    ],
    other: {
      lang: 'bn',
      heading: 'বাংলায়',
      body:
        'ArchiveX একটি ফ্রি iPhone ও iPad অ্যাপ, যেটায় ZIP, RAR (RAR5 ও কয়েক ভাগের RAR-সহ) আর 7Z ফাইল '
        + 'খোলা যায়, পাসওয়ার্ড দেওয়া আর্কাইভও। ফাইল আর ফোল্ডার থেকে ZIP বানানো যায়। সব কাজ ফোনেই হয়, '
        + 'কোনো ফাইল আপলোড হয় না।',
    },
    updated: UPDATED,
  },

  // -------------------------------------------------------- ConstructionCalc
  {
    path: '/constructioncalc',
    name: 'ConstructionCalc',
    storeName: 'ConstructionCalc: Feet & Inch',
    lang: 'en',
    languages: ['en'],
    title: 'ConstructionCalc: feet, inch and fraction calculator for iPhone',
    description:
      'ConstructionCalc is a feet-inch-fraction calculator for iPhone that works like a tape measure, '
      + 'with exact fractions to 1/64", a concrete bag calculator, right triangles and board feet.',
    eyebrow: 'iPhone app · Free, Pro one-time purchase',
    h1: 'ConstructionCalc: a feet and inch calculator',
    lead:
      'ConstructionCalc is a feet-inch-fraction calculator for iPhone that works like a tape measure: '
      + 'type 5\' 3 1/2" + 2\' 10 3/4" and get exactly 8\' 2 1/4", with fractions kept exact to 1/64".',
    appStore: '6839244679',
    privacy: '/constructioncalc/privacy',
    support: '/constructioncalc/support',
    category: 'UtilitiesApplication',
    free: false,
    pricing: 'Free to download, with one banner ad. Pro is a one-time purchase: no subscription, no trial that turns into a charge.',
    features: [
      { title: 'Exact fractions', body: 'Every length is stored as an exact fraction of an inch and rounded only for display, to the precision you choose (1/2" to 1/64"); the app shows when rounding changed the answer.' },
      { title: 'Feet-inch-fraction arithmetic', body: 'Add, subtract, multiply and divide lengths; area (ft²) and volume (ft³, yd³); results as ft-in, inches, decimal feet or metric.' },
      { title: 'Concrete bag calculator', body: 'Slab, footing or round post: cubic yards and how many 40, 50, 60 or 80 lb bags, or your own bag yield, with waste.' },
      { title: 'Right triangles and board feet', body: 'Right triangle and squaring check; board foot calculator.' },
      { title: 'A job-site keypad', body: 'Big keys you can hit with gloves on, dedicated ft / in / fraction keys, a high-contrast display for sunlight.' },
      { title: 'Pro (one-time purchase)', body: 'Stair stringer calculator with an IRC riser and tread check, rafter length and roof pitch, memory keys, unlimited history and no ads.' },
    ],
    notes: [
      'Results are for planning. Check your measurements and local building code before you build.',
      'No sign-up; calculations and settings stay on your phone.',
    ],
    faq: [
      { q: 'What is a good feet and inches calculator app for iPhone?', a: 'ConstructionCalc is a feet-inch-fraction calculator for iPhone built like a tape measure: it adds, subtracts, multiplies and divides lengths such as 5\' 3 1/2" and keeps fractions exact down to 1/64". It also calculates area, volume, concrete bags, right triangles and board feet.' },
      { q: 'How many concrete bags do I need for a slab?', a: 'In ConstructionCalc, enter the slab, footing or round post size and it gives the cubic yards and how many 40, 50, 60 or 80 lb bags you need (or bags of your own yield), with a waste allowance.' },
      { q: 'Does it calculate stair stringers and rafters?', a: 'Yes, in Pro: a stair stringer calculator (risers, treads, total run and stringer length, with an IRC riser and tread check) and a rafter length and roof pitch calculator. Pro is a one-time purchase.' },
      { q: 'Is ConstructionCalc a subscription?', a: 'No. The calculator is free with one banner ad, and Pro is a single one-time purchase you keep, restorable on a new phone with the same Apple ID.' },
    ],
    other: {
      lang: 'bn',
      heading: 'বাংলায়',
      body:
        'ConstructionCalc একটি iPhone ক্যালকুলেটর, যেটা ফুট, ইঞ্চি আর ভগ্নাংশে মাপ যোগ-বিয়োগ-গুণ-ভাগ করে, '
        + 'ঠিক ফিতার মতো — ভগ্নাংশ ১/৬৪ ইঞ্চি পর্যন্ত নির্ভুল থাকে। সাথে কংক্রিটের ব্যাগ, সমকোণী ত্রিভুজ আর '
        + 'কাঠের বোর্ড ফুটের হিসাব। মূল ক্যালকুলেটর ফ্রি, Pro একবারের কেনাকাটা।',
    },
    updated: UPDATED,
  },

  // ---------------------------------------------------- Pickixo Music Player
  {
    path: '/music-player',
    name: 'Pickixo Music Player',
    storeName: 'Pickixo Music Player',
    lang: 'en',
    languages: ['en'],
    title: 'Pickixo Music Player: offline FLAC and MP3 player with a 10-band equalizer',
    description:
      'Pickixo Music Player plays the music you own (MP3, AAC, ALAC, FLAC, WAV, AIFF) offline on '
      + 'iPhone, iPad and Mac, with a 10-band equalizer and gapless playback. One-time purchase after a 7-day trial.',
    eyebrow: 'iPhone, iPad and Mac app · 7-day free trial',
    h1: 'Pickixo Music Player',
    lead:
      'Pickixo Music Player is an offline player for iPhone, iPad and Mac that plays the music files '
      + 'you own, including FLAC, with a 10-band equalizer and gapless playback, and no subscription.',
    appStore: '6839740506',
    category: 'MultimediaApplication',
    free: false,
    pricing: 'Free download with every feature for 7 days; then a single one-time purchase unlocks playback on all your devices with the same Apple ID. No subscription, no ads, no account, no tracking.',
    features: [
      { title: 'Plays your own files', body: 'MP3, AAC, Apple Lossless, FLAC, WAV and AIFF, completely offline.' },
      { title: '10-band equalizer', body: '32 Hz to 16 kHz, ±12 dB in 0.5 dB steps, a preamp, separate bass and treble, 14 presets and your own saved presets.' },
      { title: 'Gapless playback', body: 'Live albums, DJ mixes and classical movements flow without silence between tracks.' },
      { title: 'Import whole folders', body: 'From the Files app, iCloud Drive or other storage, keeping your folder structure; from a Mac with Finder or drag and drop.' },
      { title: 'Your library', body: 'Reads titles, artists, albums, track numbers and cover art, including FLAC tags; browse by songs, albums, artists and recently added.' },
      { title: 'Made for listening', body: 'Lock screen, Control Center and headphone controls; a queue with Play Next, reorder, shuffle and repeat.' },
    ],
    notes: ['It plays files you own; it is not a streaming service.'],
    faq: [
      { q: 'Which iPhone app plays FLAC files offline?', a: 'Pickixo Music Player plays FLAC, as well as MP3, AAC, Apple Lossless, WAV and AIFF, offline on iPhone, iPad and Mac. Import songs or whole folders from the Files app or iCloud Drive, and it reads FLAC tags and cover art.' },
      { q: 'Is there a music player with a 10-band equalizer for iPhone?', a: 'Pickixo Music Player has a 10-band equalizer from 32 Hz to 16 kHz (±12 dB in 0.5 dB steps), a preamp, bass and treble controls, 14 presets and custom presets.' },
      { q: 'Is Pickixo Music Player free?', a: 'You can try every feature free for 7 days. After that, a single one-time purchase unlocks playback forever on all your devices with the same Apple ID. There is no subscription and no ads.' },
      { q: 'Does it stream music?', a: 'No. It plays the music files you already own.' },
    ],
    other: {
      lang: 'bn',
      heading: 'বাংলায়',
      body:
        'Pickixo Music Player iPhone, iPad আর Mac-এর জন্য একটি অফলাইন মিউজিক প্লেয়ার, যেটা আপনার নিজের '
        + 'গানের ফাইল (MP3, AAC, FLAC, WAV ইত্যাদি) বাজায়, ১০-ব্যান্ড ইকুয়ালাইজার আর বিরতিহীন প্লেব্যাকসহ। '
        + '৭ দিন ফ্রি চালিয়ে দেখুন, তারপর একবার কিনলেই চিরকাল; কোনো সাবস্ক্রিপশন বা বিজ্ঞাপন নেই।',
    },
    updated: UPDATED,
  },
  // ------------------------------------------------------------- PlanTally
  {
    path: '/plantally',
    name: 'PlanTally',
    storeName: 'PlanTally: PDF Takeoff Measure',
    lang: 'en',
    languages: ['en'],
    title: 'PlanTally: PDF takeoff and estimating app for iPad, iPhone and Mac',
    description:
      'PlanTally measures PDF construction drawings to scale (lengths, areas and counts) and turns them '
      + 'into a priced bid on iPad, iPhone and Mac. One purchase, no subscription, 7-day free trial.',
    eyebrow: 'iPad, iPhone and Mac app · 7-day free trial',
    h1: 'PlanTally: PDF takeoff and estimating',
    lead:
      'PlanTally is a construction takeoff app for iPad, iPhone and Mac: open your PDF plans, set the scale, '
      + 'measure lengths, areas and counts, and turn them into a priced bid you can export and send, '
      + 'with one purchase and no subscription.',
    appStore: '6840292965',
    privacy: '/plantally/privacy',
    support: '/plantally/support',
    category: 'BusinessApplication',
    free: false,
    pricing: 'Free download with every feature for 7 days. PlanTally Pro Lifetime is a one-time purchase (launch price $49.99) that works on iPad, iPhone and Mac. No subscription.',
    features: [
      { title: 'Accurate scale', body: 'Architectural, engineering and metric presets, or calibrate with any known dimension. PlanTally reads the scale printed on the sheet and offers it; viewports allow different scales on one sheet. Feet-inches-fractions to 1/16", or metric.' },
      { title: 'Every takeoff tool', body: 'Length, area, rectangle, arc, angle and count. Snap to the lines and corners of vector PDFs, tap inside a room to fill its area, and use cut-outs, roof pitch, wall height and depth for sloped areas, wall areas and volumes.' },
      { title: 'Auto Count', body: 'Box one symbol and PlanTally finds the matching symbols on the sheet as a draft you review and accept.' },
      { title: 'Price your bid', body: 'Groups with material and labor prices, waste % and markup; assemblies with formulas for materials; trade templates for drywall, flooring, roofing, painting and concrete, or your own. USD, CAD and GBP.' },
      { title: 'Reports and export', body: 'A client report PDF with your logo, company details, totals and notes; a marked-up drawing PDF with a legend; Excel (.xlsx) and CSV.' },
      { title: 'Work with your plans', body: 'Import PDFs from Files or iCloud Drive, search text across drawings, split view, markup, and compare two revisions of a sheet: removed lines in red, added lines in blue.' },
    ],
    sections: [
      {
        heading: 'Mac version direct from Pickixo (in preparation)',
        body:
          'We are preparing a Mac version of PlanTally sold directly on pickixo.com. It is not on sale yet. '
          + 'The planned price is $49.99, paid once, with no subscription. You will download the app from this site '
          + 'and receive a licence key by email. This licence will cover the Mac only. For iPad and iPhone, '
          + 'or one purchase across all three, use the App Store version, which is available now.',
      },
    ],
    notes: [
      'After the 7-day trial you can still open and view your projects; new measurements, editing and exports need PlanTally Pro Lifetime.',
      'PlanTally collects no data. Your drawings stay on your device and, if you turn on iCloud sync, in your own iCloud account.',
    ],
    faq: [
      { q: 'What is a good PDF takeoff app for iPad?', a: 'PlanTally is a construction takeoff and estimating app for iPad, iPhone and Mac. It opens PDF plans, sets the scale (or reads the scale printed on the sheet), and measures lengths, areas and counts that you can price, export and send to your client.' },
      { q: 'Is there a construction takeoff app without a subscription?', a: 'Yes. PlanTally Pro Lifetime is a one-time purchase (launch price $49.99) with no subscription, and the same purchase works on iPad, iPhone and Mac. You can try every feature free for 7 days first.' },
      { q: 'Can PlanTally count symbols on a drawing automatically?', a: 'Yes. With Auto Count you box one symbol and PlanTally finds the matching symbols on the sheet as a draft that you review and accept.' },
      { q: 'What can PlanTally export?', a: 'A client report PDF with your logo, company details, totals and notes, a marked-up drawing PDF with your measurements and a legend, and Excel (.xlsx) and CSV files.' },
      { q: 'Does PlanTally upload my drawings?', a: 'No. PlanTally collects no data. Your drawings stay on your device and, if you turn on iCloud sync, in your own iCloud account.' },
    ],
    other: {
      lang: 'bn',
      heading: 'বাংলায়',
      body:
        'PlanTally iPad, iPhone আর Mac-এর একটি কনস্ট্রাকশন টেকঅফ অ্যাপ। PDF নকশা খুলে স্কেল ঠিক করুন, '
        + 'দৈর্ঘ্য, ক্ষেত্রফল আর সংখ্যা মাপুন, তারপর দাম বসিয়ে ক্লায়েন্টের জন্য রিপোর্ট, Excel বা CSV বানান। '
        + '৭ দিন সব ফিচার ফ্রি; তারপর একবারের কেনাকাটা, কোনো সাবস্ক্রিপশন নেই। অ্যাপটি এখন ইংরেজিতে।',
    },
    updated: '2026-12-25',
  },
];

export function appPage(path: string): AppPage {
  const app = APP_PAGES.find((a) => a.path === path);
  if (!app) throw new Error(`No app page for ${path}`);
  return app;
}

export const pageForPlayId = (id: string) => APP_PAGES.find((a) => a.play === id)?.path;
export const pageForAppStoreId = (id: string) => APP_PAGES.find((a) => a.appStore === id)?.path;

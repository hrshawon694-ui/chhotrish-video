// সব সময় (সেকেন্ড), ক্যামেরা, টেক্সট, রং এখানে। কোডে সংখ্যা হার্ডকোড নেই।
// সময় নেওয়া হয়েছে SRT থেকে (শব্দ শুরুর সময়)। প্রতিটি উপাদান at − LEAD (০.২s) আগে ঢোকে।
export const m = (min: number, sec: number) => min * 60 + sec;

export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const SAFE = {top: 250, bottom: 400, side: 100};
export const MAP_CY = (SAFE.top + (H - SAFE.bottom)) / 2; // নিরাপদ এলাকার মাঝ
export const VOICE_SEC = 288.13;
export const TAIL_SEC = 2.5;
export const TOTAL_FRAMES = Math.ceil((VOICE_SEC + TAIL_SEC) * FPS);
export const LEAD = 0.2;

export const C = {
  bg: '#0E1A2B', sea: '#0A1626', land: '#1A2C46', landStroke: '#34506F', grid: '#1B2D45',
  ind: '#F2A33A', ben: '#2FB88A', wpk: '#5B8DEF', line: '#FF3B3B', river: '#6EC6FF',
  gold: '#FFD43B', white: '#FFFFFF', neutral: '#B9C8E0', violet: '#9B6BFF', grey: '#9AA7B8',
  plate: 'rgba(7,16,30,0.82)',
};
export const FONT_BN = '"Hind Siliguri", sans-serif';

// ---------- ক্যামেরা কীফ্রেম ----------
export type Key = {t: number; lng: number; lat: number; zoom: number};
export const CAMERA: Key[] = [
  {t: 0, lng: 82, lat: 22, zoom: 4.4},
  {t: 4, lng: 88.7, lat: 24.2, zoom: 6.9},
  {t: 12.8, lng: 88.8, lat: 24.2, zoom: 7.15},
  // দৃশ্য ২ — ভারত থেকে দিল্লি, তারপর বাংলা
  {t: 14.6, lng: 82, lat: 24, zoom: 4.8},
  {t: 19.4, lng: 80.5, lat: 24.5, zoom: 5.15},
  {t: 26.4, lng: 82, lat: 25, zoom: 5.0},
  // দৃশ্য ৩ — পাঞ্জাব ও বাংলা, তারপর নদী
  {t: 30.0, lng: 82, lat: 26.5, zoom: 4.95},
  {t: 33.6, lng: 82, lat: 26.5, zoom: 5.05},
  {t: 34.9, lng: 89.2, lat: 23.8, zoom: 7.1},
  {t: 40.2, lng: 89.3, lat: 23.9, zoom: 7.25},
  // দৃশ্য ৪ — মুর্শিদাবাদ, নদীয়া, মালদা
  {t: 44.0, lng: 88.5, lat: 24.3, zoom: 7.9},
  {t: 51.5, lng: 88.4, lat: 24.2, zoom: 8.35},
  {t: 66.4, lng: 88.5, lat: 24.1, zoom: 8.2},
  // দৃশ্য ৫ — খুলনা, কলকাতা, চট্টগ্রাম
  {t: 68.0, lng: 89.0, lat: 23.6, zoom: 7.8},
  {t: 74.0, lng: 88.9, lat: 23.2, zoom: 8.0},
  {t: 79.0, lng: 90.6, lat: 23.2, zoom: 7.4},
  {t: 85.8, lng: 91.0, lat: 23.2, zoom: 7.5},
  // দৃশ্য ৬ — পুরো উপমহাদেশ
  {t: 88.0, lng: 80.0, lat: 24.0, zoom: 4.9},
  {t: 96.0, lng: 80.0, lat: 24.4, zoom: 5.0},
  // দৃশ্য ৭ — পূর্ব/পশ্চিম পাকিস্তান
  {t: 97.8, lng: 80.0, lat: 25.0, zoom: 5.05},
  {t: 106.2, lng: 80.0, lat: 25.0, zoom: 5.15},
  // দৃশ্য ৮ — ১৯৭১
  {t: 108.5, lng: 87.0, lat: 24.6, zoom: 5.9},
  {t: 119.0, lng: 88.0, lat: 24.2, zoom: 6.4},
  {t: 121.5, lng: 89.4, lat: 23.8, zoom: 7.0},
  // দৃশ্য ৯ — সীমান্ত
  {t: 123.0, lng: 89.4, lat: 24.6, zoom: 6.3},
  {t: 133.5, lng: 89.8, lat: 24.9, zoom: 6.4},
  {t: 138.5, lng: 89.6, lat: 25.0, zoom: 6.0},
  // দৃশ্য ১০ — কুচবিহার (আগে দূরে, তারপর ঢোকা)
  {t: 141.6, lng: 89.45, lat: 26.2, zoom: 9.1},
  {t: 170.5, lng: 89.4, lat: 26.2, zoom: 9.35},
  // দৃশ্য ১১ — ছিটমহল
  {t: 174.0, lng: 89.15, lat: 26.1, zoom: 9.4},
  {t: 180.6, lng: 89.15, lat: 26.1, zoom: 9.5},
  {t: 207.0, lng: 89.15, lat: 26.1, zoom: 9.55},
  {t: 223.0, lng: 89.4, lat: 26.2, zoom: 9.5},
  {t: 238.0, lng: 89.2, lat: 26.1, zoom: 9.45},
  {t: 241.5, lng: 89.2, lat: 26.1, zoom: 9.0},
  {t: 243.5, lng: 89.78, lat: 26.0, zoom: 10.0},
  {t: 253.0, lng: 89.4, lat: 26.1, zoom: 9.2},
  {t: 262.5, lng: 89.2, lat: 26.2, zoom: 8.7},
  {t: 275.6, lng: 89.0, lat: 25.8, zoom: 7.4},
  // দৃশ্য ১৭ — জুম আউট
  {t: 283.0, lng: 88.8, lat: 24.2, zoom: 6.6},
  {t: 288.1, lng: 87.5, lat: 24.0, zoom: 5.6},
];

// ---------- ঘটনা তালিকা ----------
export type Popup = {text: string; at: number; dur: number; color?: string; mode?: 'char' | 'word'; size?: number; y?: number};
export const POPUPS: Popup[] = [
  {text: 'বাংলা', at: 3.28, dur: 2.6, color: C.white, mode: 'char', size: 150},
  {text: 'বাস্তুচ্যুত', at: 91.74, dur: 2.8, color: C.gold, mode: 'char', size: 130},
  {text: 'পূর্ব বাংলা', at: 97.96, dur: 1.4, color: C.ben, mode: 'word', size: 110},
  {text: 'পূর্ব পাকিস্তান', at: 99.58, dur: 1.2, color: C.ben, mode: 'word', size: 100},
  {text: 'পশ্চিম পাকিস্তান', at: 101.08, dur: 2.6, color: C.wpk, mode: 'word', size: 100},
  {text: 'মুক্তিযুদ্ধ', at: 109.2, dur: 2.6, color: C.white, mode: 'char', size: 130},
  {text: 'বাংলাদেশ', at: 120.64, dur: 3.2, color: C.gold, mode: 'char', size: 160},
  {text: 'ভারত–পূর্ব পাকিস্তান', at: 126.28, dur: 2.6, color: C.white, mode: 'word', size: 82},
  {text: 'ভারত–বাংলাদেশ', at: 129.58, dur: 3.0, color: C.gold, mode: 'word', size: 92},
  {text: 'র‍্যাডক্লিফ লাইন → আজকের সীমান্ত', at: 124.44, dur: 1.6, color: C.line, mode: 'word', size: 64},
  {text: 'ছিটমহল ১৬২', at: 173.54, dur: 3.0, color: C.gold, mode: 'char', size: 130},
  {text: 'দাহালা খাগড়াবাড়ি', at: 182.48, dur: 3.6, color: C.white, mode: 'word', size: 100},
  {text: 'নাগরিকত্বহীন', at: 222.44, dur: 2.4, color: C.white, mode: 'char', size: 120},
  {text: '১৬২ ছিটমহল হাত বদল', at: 238.92, dur: 3.0, color: C.gold, mode: 'word', size: 88},
  {text: 'নাগরিকত্ব ✓', at: 257.56, dur: 2.4, color: C.ben, mode: 'char', size: 110},
  {text: 'তিনবিঘা করিডর', at: 271.58, dur: 3.0, color: C.white, mode: 'word', size: 90},
];

export type Tag = {text: string; at: number; dur: number; slot: number; color?: string; italic?: boolean; icon?: string};
export const TAGS: Tag[] = [
  {text: 'গ্রাম', at: 6.74, dur: 1.5, slot: 0, icon: 'house'},
  {text: 'নদী', at: 7.56, dur: 1.5, slot: 1, icon: 'wave'},
  {text: 'পরিবার', at: 8.3, dur: 1.6, slot: 2, icon: 'family'},
  {text: 'প্রদেশ ভাগ', at: 27.62, dur: 1.6, slot: 1, color: C.gold},
  {text: 'ভারতের দীর্ঘতম স্থলসীমান্ত', at: 133.68, dur: 3.2, slot: 1, color: C.white},
  {text: '১৭১৩ – মুঘল–কুচবিহার চুক্তি', at: 146.48, dur: 3.2, slot: 1, color: C.gold},
  {text: 'লোককথা: তাস ও দাবার বাজি', at: 157.3, dur: 5.2, slot: 2, color: C.grey, italic: true},
  {text: '১৯৪৯ – ভারতে যোগ', at: 169.46, dur: 2.4, slot: 1, color: C.gold},
  {text: '১৯৭৪ – ইন্দিরা গান্ধী ও শেখ মুজিবুর রহমান', at: 207.14, dur: 3.4, slot: 1, color: C.gold},
  {text: 'ফসল: পাট', at: 198.98, dur: 2.3, slot: 2, color: C.white},
  {text: 'বিশ্বের একমাত্র তৃতীয় স্তরের ছিটমহল', at: 191.28, dur: 3.1, slot: 1, color: C.gold},
  {text: 'দহগ্রাম–আঙ্গারপোতা', at: 265.08, dur: 3.2, slot: 2, color: C.ben},
  {text: 'মে ২০১৫', at: 217.7, dur: 2.2, slot: 2, color: C.gold},
];

export type Pin = {lng: number; lat: number; label: string; at: number; dur: number; side?: 'l' | 'r'; color?: string; ring?: boolean};
export const PINS: Pin[] = [
  {lng: 86.0, lat: 28.0, label: 'পাহাড়', at: 15.52, dur: 2.2, side: 'r', color: C.neutral},
  {lng: 88.5, lat: 16.5, label: 'বঙ্গোপসাগর', at: 17.28, dur: 2.8, side: 'r', color: C.river},
  {lng: 77.21, lat: 28.61, label: 'দিল্লি', at: 19.7, dur: 3.2, side: 'r', color: C.gold, ring: true},
  {lng: 74.4, lat: 31.4, label: 'পাঞ্জাব', at: 28.52, dur: 2.6, side: 'l', color: C.violet},
  {lng: 88.2, lat: 25.6, label: 'বাংলা', at: 29.46, dur: 2.6, side: 'r', color: C.neutral},
  {lng: 88.37, lat: 23.4, label: 'হুগলি', at: 34.78, dur: 2.2, side: 'l', color: C.river},
  {lng: 89.3, lat: 24.0, label: 'পদ্মা', at: 36.44, dur: 2.0, side: 'r', color: C.river},
  {lng: 90.7, lat: 23.3, label: 'মেঘনা', at: 37.42, dur: 2.3, side: 'r', color: C.river},
  {lng: 88.36, lat: 22.57, label: 'কলকাতা বন্দর', at: 75.88, dur: 3.0, side: 'l', color: C.gold, ring: true},
  {lng: 89.45, lat: 26.32, label: 'কোচবিহার', at: 140.84, dur: 3.0, side: 'r', color: C.gold, ring: true},
  {lng: 89.78, lat: 26.0, label: 'দাসিয়ারছড়া', at: 242.36, dur: 3.2, side: 'r', color: C.gold, ring: true},
];

// আনুমানিক অবস্থান (প্রতীকী) — পতাকা: PAK / IND
export type Flag = {lng: number; lat: number; kind: 'PAK' | 'IND'; label?: string; at: number; dur: number; swap?: {at: number; kind: 'PAK' | 'IND'}; side?: 'l' | 'r'};
export const FLAGS: Flag[] = [
  {lng: 88.25, lat: 24.1, kind: 'PAK', label: 'বহরমপুর', at: 54.04, dur: 13.2, swap: {at: 63.74, kind: 'IND'}, side: 'r'},
  {lng: 88.5, lat: 23.4, kind: 'PAK', label: 'নদীয়া', at: 56.0, dur: 11.2, swap: {at: 64.0, kind: 'IND'}, side: 'l'},
  {lng: 88.15, lat: 25.0, kind: 'PAK', label: 'মালদা', at: 56.9, dur: 10.3, swap: {at: 64.3, kind: 'IND'}, side: 'l'},
];

// জেলা/অঞ্চল ব্লব (প্রতীকী ব্যাসার্ধ, ডিগ্রিতে)
export type Blob = {lng: number; lat: number; r: number; color: string; at: number; dur: number; label?: string; recolor?: {at: number; color: string}; flag?: {kind: 'IND' | 'PAK'; at: number; dur: number}; side?: 'l' | 'r'};
export const BLOBS: Blob[] = [
  {lng: 88.3, lat: 24.2, r: 0.3, color: C.neutral, at: 60.96, dur: 4.3, label: 'মুর্শিদাবাদ', recolor: {at: 62.4, color: C.ind}, side: 'r'},
  {lng: 89.54, lat: 22.85, r: 0.36, color: C.ind, at: 67.54, dur: 9.0, label: 'খুলনা', recolor: {at: 70.62, color: C.ben}, flag: {kind: 'IND', at: 68.24, dur: 2.2}, side: 'r'},
  {lng: 92.2, lat: 22.7, r: 0.5, color: C.ind, at: 79.54, dur: 6.8, label: 'পার্বত্য চট্টগ্রাম', recolor: {at: 84.84, color: C.ben}, flag: {kind: 'IND', at: 81.0, dur: 3.0}, side: 'r'},
];

export type Arrow = {from: [number, number]; to: [number, number]; color: string; at: number; dur: number; double?: boolean; label?: string};
export const ARROWS: Arrow[] = [
  {from: [88.4, 24.1], to: [89.5, 22.9], color: C.gold, at: 72.3, dur: 3.8, double: true, label: 'খুলনা ⇄ মুর্শিদাবাদ'},
  {from: [89.6, 23.8], to: [72.0, 30.0], color: C.gold, at: 102.98, dur: 3.2, double: true, label: '১,০০০ মাইলের বেশি'},
];

// ভৌগোলিক রেখা: border = র‍্যাডক্লিফ/আজকের সীমান্ত (data script থেকে)
export type GLine = {src: string; color: string; width: number; at: number; draw: number; until: number; alpha: number; glow?: boolean; head?: boolean; sweep?: boolean};
export const RIVERS: Record<string, number[][]> = {
  hooghly: [[87.92, 24.8], [88.25, 24.1], [88.37, 23.4], [88.35, 22.57], [88.1, 21.65]],
  padma: [[88.5, 24.4], [88.6, 24.37], [89.3, 24.0], [89.75, 23.75], [90.65, 23.22]],
  meghna: [[91.0, 24.05], [90.85, 23.6], [90.65, 23.22], [90.75, 22.6], [90.95, 22.1]],
};
export const LINES: GLine[] = [
  {src: 'border', color: C.line, width: 7, at: 4.2, draw: 1.8, until: 13.4, alpha: 1, glow: true, head: true},
  {src: 'border', color: C.line, width: 4, at: 13.4, draw: 0.01, until: 107.0, alpha: 0.5},
  {src: 'hooghly', color: C.river, width: 5, at: 34.78, draw: 1.6, until: 44, alpha: 1},
  {src: 'padma', color: C.river, width: 5, at: 36.1, draw: 1.6, until: 44, alpha: 1},
  {src: 'meghna', color: C.river, width: 5, at: 37.2, draw: 1.6, until: 44, alpha: 1},
  {src: 'hooghly', color: C.river, width: 7, at: 76.84, draw: 1.6, until: 81, alpha: 1, glow: true},
  {src: 'border', color: C.line, width: 8, at: 124.7, draw: 2.0, until: 999, alpha: 1, glow: true, head: true},
  {src: 'border', color: C.white, width: 6, at: 131.1, draw: 2.6, until: 136.4, alpha: 0.9, sweep: true, head: true},
];

export type Fill = {keys: string[]; color: string; at: number; until: number; alpha: number; alphaTo?: {at: number; alpha: number}};
export const FILLS: Fill[] = [
  {keys: ['WB', 'BGD'], color: '#CFE0FF', at: 1.9, until: 13.4, alpha: 0.4},
  {keys: ['IND'], color: C.ind, at: 17.2, until: 26.4, alpha: 0.28},
  {keys: ['PUNJAB_IN', 'PUNJAB_PK'], color: C.violet, at: 28.52, until: 33.8, alpha: 0.6},
  {keys: ['WB', 'BGD'], color: '#CFE0FF', at: 29.46, until: 33.8, alpha: 0.45},
  {keys: ['BGD'], color: C.ben, at: 97.96, until: 9999, alpha: 0.5, alphaTo: {at: 120.64, alpha: 0.85}},
  {keys: ['PAK'], color: C.wpk, at: 101.08, until: 9999, alpha: 0.5},
  {keys: ['IND'], color: C.ind, at: 104.52, until: 9999, alpha: 0.5},
];

export type Crowd = {from: [number, number]; to: [number, number]; count: number; at: number; dur: number; color: string};
export const CROWDS: Crowd[] = [
  {from: [74.4, 31.2], to: [69.6, 29.8], count: 9, at: 86.4, dur: 9.0, color: C.gold},
  {from: [74.4, 31.2], to: [78.2, 28.6], count: 9, at: 86.6, dur: 8.8, color: C.gold},
  {from: [88.8, 23.8], to: [90.8, 23.8], count: 8, at: 87.0, dur: 8.6, color: C.gold},
  {from: [89.4, 23.8], to: [87.6, 24.4], count: 8, at: 87.2, dur: 8.4, color: C.gold},
  {from: [90.3, 24.0], to: [88.5, 24.6], count: 8, at: 110.2, dur: 9.0, color: C.gold},
  {from: [91.0, 23.6], to: [91.6, 23.8], count: 6, at: 110.4, dur: 8.8, color: C.gold},
  {from: [90.5, 24.7], to: [91.4, 25.4], count: 6, at: 110.6, dur: 8.6, color: C.gold},
  {from: [92.0, 24.8], to: [92.8, 25.9], count: 6, at: 110.8, dur: 8.4, color: C.gold},
];

export type Counter = {kind: 'int' | 'croreLakh'; to: number; at: number; dur: number; label: string; prefix?: string; unit?: string; color: string; x: number; y: number; size: number; bar?: number};
export const COUNTERS: Counter[] = [
  {kind: 'croreLakh', to: 14500000, at: 88.66, dur: 3.0, label: 'বাস্তুচ্যুত মানুষ', prefix: 'প্রায়', color: C.gold, x: 540, y: 1300, size: 100},
  {kind: 'croreLakh', to: 10000000, at: 112.76, dur: 3.0, label: 'শরণার্থী', prefix: 'প্রায়', color: C.gold, x: 540, y: 1250, size: 100},
  {kind: 'int', to: 4096, at: 131.1, dur: 2.4, label: 'র‍্যাডক্লিফ রেখা → আজকের সীমান্ত', unit: 'কিমি', color: C.gold, x: 540, y: 1290, size: 150},
  {kind: 'int', to: 111, at: 175.1, dur: 1.4, label: 'ভারতের ছিট, বাংলাদেশের ভেতরে', unit: 'টি', color: C.ind, x: 300, y: 1310, size: 130},
  {kind: 'int', to: 51, at: 177.5, dur: 1.4, label: 'বাংলাদেশের ছিট, ভারতের ভেতরে', unit: 'টি', color: C.ben, x: 780, y: 1310, size: 130},
  {kind: 'int', to: 37000, at: 249.7, dur: 2.0, label: 'ভারতীয় ছিটমহলে', prefix: 'প্রায়', unit: 'জন', color: C.ind, x: 290, y: 1300, size: 84, bar: 37},
  {kind: 'int', to: 14000, at: 253.5, dur: 2.0, label: 'বাংলাদেশি ছিটমহলে', prefix: 'প্রায়', unit: 'জন', color: C.ben, x: 790, y: 1300, size: 84, bar: 14},
];

export type Year = {at: number; from: number; to: number; spin: number; until: number};
export const YEARS: Year[] = [
  {at: 18.34, from: 1947, to: 1947, spin: 0, until: 28},
  {at: 106.26, from: 1947, to: 1971, spin: 1.9, until: 112},
  {at: 284.9, from: 1947, to: 2015, spin: 1.8, until: 288.1},
];

export type CalDate = {at: number; day: number; month: string; year: number; circle?: boolean; note?: string};
export const CALENDARS: {dates: CalDate[]}[] = [
  {dates: [{at: 22.98, day: 8, month: 'জুলাই', year: 1947, circle: true}]},
  {dates: [{at: 44.88, day: 17, month: 'আগস্ট', year: 1947, circle: true, note: 'রায় প্রকাশ'}]},
  {dates: [{at: 53.16, day: 14, month: 'আগস্ট', year: 1947, circle: true}]},
  {dates: [{at: 58.66, day: 17, month: 'আগস্ট', year: 1947, circle: true, note: 'রায় প্রকাশ'}, {at: 62.88, day: 18, month: 'আগস্ট', year: 1947, circle: true}]},
  {dates: [{at: 116.36, day: 16, month: 'ডিসেম্বর', year: 1971, circle: true}]},
];

export type Person = {at: number; dur: number; name?: string; sub?: string; mono: string; color: string; x: number; y: number; size: number};
export const PERSONS: Person[] = [
  {at: 9.9, dur: 3.2, mono: '???', color: C.wpk, x: 790, y: 470, size: 260},
  {at: 21.1, dur: 4.2, name: 'সিরিল র‍্যাডক্লিফ', sub: 'ব্রিটিশ আইনজীবী', mono: 'র‍্যা', color: C.wpk, x: 790, y: 470, size: 260},
  {at: 208.3, dur: 4.0, name: 'ইন্দিরা গান্ধী', mono: 'ই', color: C.ind, x: 290, y: 560, size: 220},
  {at: 209.94, dur: 3.6, name: 'শেখ মুজিবুর রহমান', mono: 'শে', color: C.ben, x: 790, y: 560, size: 220},
];

export type Icon = {kind: string; x: number; y: number; size: number; at: number; dur: number; color: string; label?: string; mark?: {kind: 'x' | 'tick'; at: number}};
export const ICONS: Icon[] = [
  {kind: 'clock', x: 540, y: 1330, size: 170, at: 24.86, dur: 2.4, color: C.gold, label: '৫ সপ্তাহ'},
  {kind: 'radio', x: 540, y: 1330, size: 170, at: 59.6, dur: 2.4, color: C.gold},
  {kind: 'sevenPeople', x: 540, y: 1330, size: 120, at: 113.9, dur: 3.0, color: C.gold, label: 'প্রতি ৭ জনে ১ জন'},
  {kind: 'questions', x: 540, y: 500, size: 110, at: 123.36, dur: 2.4, color: C.gold},
  {kind: 'scroll', x: 540, y: 1330, size: 170, at: 146.48, dur: 3.2, color: C.gold},
  {kind: 'cards', x: 400, y: 1330, size: 150, at: 159.0, dur: 3.6, color: C.grey},
  {kind: 'chess', x: 690, y: 1330, size: 150, at: 159.98, dur: 2.8, color: C.grey},
  {kind: 'school', x: 270, y: 1330, size: 150, at: 224.94, dur: 8.4, color: C.white, label: 'স্কুল', mark: {kind: 'x', at: 225.2}},
  {kind: 'hospital', x: 540, y: 1330, size: 150, at: 226.22, dur: 7.1, color: C.white, label: 'হাসপাতাল', mark: {kind: 'x', at: 226.5}},
  {kind: 'bolt', x: 810, y: 1330, size: 150, at: 227.64, dur: 5.7, color: C.white, label: 'বিদ্যুৎ', mark: {kind: 'x', at: 227.9}},
  {kind: 'boyId', x: 540, y: 560, size: 230, at: 229.28, dur: 4.0, color: C.neutral},
  {kind: 'candle', x: 840, y: 560, size: 170, at: 248.46, dur: 2.4, color: C.gold},
  {kind: 'handsUp', x: 540, y: 1360, size: 120, at: 244.14, dur: 4.6, color: C.white},
  {kind: 'school', x: 270, y: 1330, size: 140, at: 259.92, dur: 3.0, color: C.white, label: 'স্কুল', mark: {kind: 'tick', at: 260.2}},
  {kind: 'hospital', x: 540, y: 1330, size: 140, at: 261.26, dur: 1.8, color: C.white, label: 'হাসপাতাল', mark: {kind: 'tick', at: 261.5}},
  {kind: 'bolt', x: 810, y: 1330, size: 140, at: 261.9, dur: 1.4, color: C.white, label: 'বিদ্যুৎ', mark: {kind: 'tick', at: 262.1}},
  {kind: 'house', x: 270, y: 1330, size: 150, at: 279.2, dur: 3.0, color: C.white, label: 'ঘর'},
  {kind: 'jute', x: 540, y: 1330, size: 150, at: 279.98, dur: 2.6, color: C.ben, label: 'পাটখেত'},
  {kind: 'family', x: 810, y: 1330, size: 150, at: 281.3, dur: 2.2, color: C.white, label: 'মানুষ'},
  {kind: 'clock', x: 540, y: 1330, size: 150, at: 283.88, dur: 2.2, color: C.gold, label: '৩৬ দিন'},
];

// ছিট বিন্দু — সংখ্যা সত্য (১১১ + ৫১), অবস্থান প্রতীকী
export const ENCLAVES = {
  seed: 1971,
  amber: {count: 111, box: [88.45, 25.78, 89.2, 26.45], at: 175.1, stagger: 0.012},
  teal: {count: 51, box: [89.3, 26.0, 89.85, 26.45], at: 177.5, stagger: 0.02},
  swapAt: 239.92,
  swapDur: 0.9,
  until: 9999,
};
// কুচবিহারের এলোমেলো ছোপ (১৭১৩ চুক্তি)
export const PATCHES = {
  seed: 1713,
  amberInTeal: {count: 16, box: [88.5, 25.8, 89.2, 26.4], at: 151.5, until: 157.3},
  tealInAmber: {count: 12, box: [89.3, 26.0, 89.85, 26.45], at: 154.7, until: 157.3},
};

export const DIMS: {at: number; until: number; amount: number}[] = [
  {at: 180.66, until: 207.14, amount: 0.82},
  {at: 207.14, until: 222.44, amount: 0.8},
  {at: 235.7, until: 241.4, amount: 0.7},
  {at: 265.08, until: 275.58, amount: 0.9},
];

export const NESTED = {
  at: 180.66, until: 207.14, panel: 880, cy: 900,
  sizes: [120, 360, 1080, 3240], colors: [C.ind, C.ben, C.ind, C.ben], zooms: [4.55, 2.2, 0.733, 0.275],
  stageAt: [183.46, 184.9, 187.2, 189.64], zoomDur: 0.9,
  backAt: 194.4, pitchAt: 195.0, pitchUntil: 199.0, squareMeters: 84, pitchMeters: [105, 68],
  juteAt: 198.98, farmerAt: 200.66, outAt: 202.4, pathAt: 202.82, pathDur: 3.4, homePx: [-400, 250],
  labels: {sq: 'প্রায় ৭,০০০ বর্গমিটার ≈ ১টি ফুটবল মাঠ'},
};
export const TREATY = {at: 210.56, until: 222.0, bdTickAt: 212.74, clockAt: 214.86, inTickAt: 217.7, y: 880};
export const CLOCK = {at: 235.7, until: 241.4, midnightAt: 238.14, dateText: '৩১ জুলাই ২০১৫', y: 820};
export const RAIN = {at: 243.22, until: 249.6};
export const CORRIDOR = {at: 265.08, until: 275.58, measureAt: 272.8, y: 860, label: '১৭৮ মিটার'};
export const OUTRO = {fadeAt: 287.2, textAt: 288.3, text1: '৩৬ দিনের দাগ', text2: '৬৮ বছরের জট'};
export const INTRO = {until: 2.4, countFrom: 0, countTo: 36, countDur: 1.3, unit: 'দিন'};
export const CREDIT = 'Borders: Natural Earth · Geometry: schematic where marked · Voice-over: creator';

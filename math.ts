import {W, MAP_CY} from './config';

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
// সর্বোচ্চ ৩টি ইজিং (প্রজেক্ট নিয়ম) + কাউন্টারের easeOutExpo
export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOutBack = (t: number) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
export const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

// ---------- বাংলা অঙ্ক ও ফরম্যাট ----------
const BN = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
export const bn = (s: string | number) => String(s).replace(/[0-9]/g, (d) => BN[+d]);
// ভারতীয় গ্রুপিং: ১,৪৫,০০,০০০
export const bnGroup = (n: number) => {
  const s = Math.round(n).toString();
  if (s.length <= 3) return bn(s);
  const last3 = s.slice(-3);
  let rest = s.slice(0, -3);
  const parts: string[] = [];
  while (rest.length > 2) { parts.unshift(rest.slice(-2)); rest = rest.slice(0, -2); }
  if (rest) parts.unshift(rest);
  return bn(parts.join(',') + ',' + last3);
};
export const bnCroreLakh = (n: number) => {
  const cr = Math.floor(n / 1e7);
  const lk = Math.floor((n % 1e7) / 1e5);
  return cr > 0 ? (lk > 0 ? `${bn(cr)} কোটি ${bn(lk)} লাখ` : `${bn(cr)} কোটি`) : `${bn(lk)} লাখ`;
};
export const graphemes = (text: string): string[] => {
  try {
    // @ts-ignore
    const seg = new Intl.Segmenter('bn', {granularity: 'grapheme'});
    return Array.from(seg.segment(text), (s: any) => s.segment);
  } catch (e) {
    return Array.from(text);
  }
};

// ---------- ওয়েব-মার্কেটর (স্থানীয় স্থানাঙ্ক, জুম ১০ পিক্সেল, ORIGIN থেকে) ----------
export const Z0 = 10;
const WORLD0 = 256 * Math.pow(2, Z0);
export const PX_PER_DEG0 = WORLD0 / 360;
const rawWorld = (lng: number, lat: number): [number, number] => {
  const s = Math.sin((lat * Math.PI) / 180);
  return [((lng + 180) / 360) * WORLD0, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * WORLD0];
};
const ORIGIN = rawWorld(89, 24);
export const toLocal = (lng: number, lat: number): [number, number] => {
  const w = rawWorld(lng, lat);
  return [w[0] - ORIGIN[0], w[1] - ORIGIN[1]];
};

export type Cam = {lng: number; lat: number; zoom: number};
export type Projector = {
  scale: number;
  zoom: number;
  project: (lng: number, lat: number) => {x: number; y: number};
  groupTransform: string;
  pxPerDeg: number;
};
// সব ওভারলে একই প্রজেক্টর ব্যবহার করে — ম্যাপ নড়লে সব একসঙ্গে সরে
export const makeProjector = (cam: Cam): Projector => {
  const s = Math.pow(2, cam.zoom - Z0);
  const c = toLocal(cam.lng, cam.lat);
  return {
    scale: s,
    zoom: cam.zoom,
    pxPerDeg: PX_PER_DEG0 * s,
    project: (lng, lat) => {
      const p = toLocal(lng, lat);
      return {x: W / 2 + (p[0] - c[0]) * s, y: MAP_CY + (p[1] - c[1]) * s};
    },
    groupTransform: `translate(${W / 2 - c[0] * s} ${MAP_CY - c[1] * s}) scale(${s})`,
  };
};

export const ringToPath = (ring: number[][]) => {
  let d = '';
  for (let i = 0; i < ring.length; i++) {
    const p = toLocal(ring[i][0], ring[i][1]);
    d += (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
  }
  return d + 'Z';
};
export const polysToPath = (polys: number[][][][]) => polys.map((poly) => poly.map(ringToPath).join('')).join('');

// polyline-এর প্রথম frac অংশ (দৈর্ঘ্য ধরে) → {d, head:[x,y] (স্থানীয়)}
export const partialPolylines = (lines: number[][][], frac: number) => {
  const loc = lines.map((l) => l.map((p) => toLocal(p[0], p[1])));
  const lens = loc.map((l) => l.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0));
  const total = lens.reduce((a, b) => a + b, 0) || 1;
  let remain = clamp(frac) * total;
  let d = '';
  let head: number[] | null = null;
  for (let i = 0; i < loc.length && remain > 0; i++) {
    const l = loc[i];
    d += `M${l[0][0].toFixed(1)} ${l[0][1].toFixed(1)}`;
    head = l[0];
    for (let j = 1; j < l.length; j++) {
      const seg = Math.hypot(l[j][0] - l[j - 1][0], l[j][1] - l[j - 1][1]);
      if (remain >= seg) {
        d += `L${l[j][0].toFixed(1)} ${l[j][1].toFixed(1)}`;
        head = l[j];
        remain -= seg;
      } else {
        const f = remain / (seg || 1);
        const x = l[j - 1][0] + (l[j][0] - l[j - 1][0]) * f;
        const y = l[j - 1][1] + (l[j][1] - l[j - 1][1]) * f;
        d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
        head = [x, y];
        remain = 0;
        break;
      }
    }
  }
  return {d, head, total};
};

// নির্ধারিত (seeded) র‍্যান্ডম — প্রতি ফ্রেমে একই ফল
export const rng = (seed: number) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export const mixHex = (a: string, b: string, u: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * u).toString(16).padStart(2, '0')).join('');
};

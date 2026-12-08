// Natural Earth (পাবলিক ডোমেইন) থেকে সীমানা নামিয়ে src/data/geo.json বানায়।
// ব্যবহার: npm run data   (বা --if-missing: ফাইল আগে থেকে থাকলে বাদ)
import fs from 'node:fs';

const OUT = new URL('../src/data/geo.json', import.meta.url);
if (process.argv.includes('--if-missing')) {
  try {
    const j = JSON.parse(fs.readFileSync(OUT, 'utf8'));
    if (!j.placeholder) process.exit(0);
  } catch {}
}
const BASE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/';
const get = async (f) => {
  if (process.env.NE_DIR) return JSON.parse(fs.readFileSync(process.env.NE_DIR + '/' + f, 'utf8'));
  const r = await fetch(BASE + f);
  if (!r.ok) throw new Error(f + ' ' + r.status);
  return r.json();
};

// Ramer–Douglas–Peucker
const rdp = (pts, tol) => {
  if (pts.length < 3) return pts;
  const n = pts.length;
  if (pts[0][0] === pts[n - 1][0] && pts[0][1] === pts[n - 1][1]) {
    // বন্ধ রিং: মাঝখানে ভাগ করে দুই অংশ আলাদা সরল করি (নইলে সব বাদ পড়ত)
    const mid = n >> 1;
    return rdp(pts.slice(0, mid + 1), tol).concat(rdp(pts.slice(mid), tol).slice(1));
  }
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const st = [[0, pts.length - 1]];
  while (st.length) {
    const [a, b] = st.pop();
    let md = 0, mi = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1e-12;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + bx * ay - by * ax) / L;
      if (d > md) { md = d; mi = i; }
    }
    if (md > tol) { keep[mi] = 1; st.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
};
const r3 = (p) => [Math.round(p[0] * 1000) / 1000, Math.round(p[1] * 1000) / 1000];
const polysOf = (g, tol) => {
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  return polys
    .map((poly) => poly.map((ring) => rdp(ring.map(r3), tol)).filter((r) => r.length >= 4))
    .filter((p) => p.length);
};
const inBox = (poly) => poly[0].some((p) => p[0] > 55 && p[0] < 106 && p[1] > -2 && p[1] < 45);

const main = async () => {
  console.log('Natural Earth নামানো হচ্ছে…');
  const [c50, c10, a1] = await Promise.all([
    get('ne_50m_admin_0_countries.geojson'),
    get('ne_10m_admin_0_countries.geojson'),
    get('ne_10m_admin_1_states_provinces.geojson'),
  ]);
  const code = (f) => f.properties.ADM0_A3 || f.properties.ISO_A3;
  const countries = {};
  for (const f of c50.features) {
    const k = code(f);
    const ps = polysOf(f.geometry, 0.01).filter(inBox);
    if (ps.length) countries[k] = ps;
  }
  for (const f of c10.features) {
    const k = code(f);
    if (k === 'IND' || k === 'BGD' || k === 'PAK') countries[k] = polysOf(f.geometry, 0.003).filter(inBox);
  }
  const regions = {WB: [], PUNJAB_IN: [], PUNJAB_PK: []};
  for (const f of a1.features) {
    const p = f.properties;
    if (p.adm0_a3 === 'IND' && p.name === 'West Bengal') regions.WB.push(...polysOf(f.geometry, 0.01));
    if (p.adm0_a3 === 'IND' && p.name === 'Punjab') regions.PUNJAB_IN.push(...polysOf(f.geometry, 0.01));
    if (p.adm0_a3 === 'PAK' && p.name === 'Punjab') regions.PUNJAB_PK.push(...polysOf(f.geometry, 0.01));
  }
  // বাংলাদেশের রিং-এর যে অংশ ভারতের সীমানার গা ঘেঁষে = ভারত–বাংলাদেশ সীমান্ত (র‍্যাডক্লিফ রেখা)
  const indSegs = [];
  for (const poly of countries.IND) for (const ring of poly) for (let i = 1; i < ring.length; i++) indSegs.push([ring[i - 1], ring[i]]);
  const dSeg = (p, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1e-12)));
    return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
  };
  const near = (p) => {
    if (p[1] < 20.5 || p[1] > 27) return false;
    for (const [a, b] of indSegs) {
      if (Math.abs(a[0] - p[0]) > 0.5 || Math.abs(a[1] - p[1]) > 0.5) continue;
      if (dSeg(p, a, b) < 0.03) return true;
    }
    return false;
  };
  let border = [];
  for (const poly of countries.BGD) {
    const ring = poly[0];
    const flags = ring.map(near);
    let cur = [];
    for (let i = 0; i < ring.length; i++) {
      if (flags[i]) cur.push(ring[i]);
      else { if (cur.length > 1) border.push(cur); cur = []; }
    }
    if (cur.length > 1) border.push(cur);
  }
  border = border.filter((l) => l.length > 3);
  // উত্তর থেকে দক্ষিণে আঁকার জন্য: প্রতিটি লাইন উত্তর প্রান্ত থেকে শুরু, লাইনগুলো উত্তর→দক্ষিণ সাজানো
  border = border.map((l) => (l[0][1] < l[l.length - 1][1] ? l.slice().reverse() : l));
  border.sort((a, b) => Math.max(...b.map((p) => p[1])) - Math.max(...a.map((p) => p[1])));
  console.log('border লাইন:', border.length, 'পয়েন্ট:', border.reduce((s, l) => s + l.length, 0));
  fs.writeFileSync(OUT, JSON.stringify({countries, regions, border}));
  console.log('লেখা হলো src/data/geo.json');
};
main().catch((e) => {
  console.error('ডেটা নামানো যায়নি:', e.message);
  process.exit(1);
});

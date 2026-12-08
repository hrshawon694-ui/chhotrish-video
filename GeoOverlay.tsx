import React from 'react';
import {C, PINS, FLAGS, BLOBS, ARROWS, CROWDS, ENCLAVES, PATCHES, FPS} from '../config';
import {Projector, clamp, prog, easeOutBack, easeInOutCubic, mixHex, rng, lerp, graphemes} from '../math';
import {life, pop} from '../ui/anim';
import {FlagShape, Silhouette} from '../ui/Icons';
import {HIND} from '../fonts';

export const Pill: React.FC<{x: number; y: number; text: string; color?: string; size?: number; anchor?: 'start' | 'end' | 'middle'; opacity?: number}> = ({x, y, text, color = '#fff', size = 40, anchor = 'middle', opacity = 1}) => {
  const w = graphemes(text).length * size * 0.56 + 36, h = size * 1.6;
  const rx = anchor === 'middle' ? x - w / 2 : anchor === 'start' ? x : x - w;
  return (
    <g opacity={opacity}>
      <rect x={rx} y={y - h / 2} width={w} height={h} rx={h / 2} fill={C.plate} stroke={color} strokeWidth={2.5} />
      <text x={rx + w / 2} y={y + size * 0.34} textAnchor="middle" fontFamily={HIND} fontWeight={700} fontSize={size} fill={color}>{text}</text>
    </g>
  );
};

const Leader: React.FC<{x: number; y: number; label: string; side: 'l' | 'r'; color: string; p: number; o: number; ring?: boolean; t: number}> = ({x, y, label, side, color, p, o, ring, t}) => {
  const dx = side === 'r' ? 110 : -110, dy = -90;
  const lx = x + dx * p, ly = y + dy * p;
  const w = graphemes(label).length * 40 * 0.56 + 36;
  const pillX = side === 'r' ? lx : lx;
  const drop = (1 - clamp(p)) * -60;
  return (
    <g opacity={o}>
      {ring && [0, 1].map((i) => {
        const ph = ((t * 0.83 + i * 0.5) % 1);
        return <circle key={i} cx={x} cy={y} r={10 + ph * 46} fill="none" stroke={color} strokeWidth={3} opacity={1 - ph} />;
      })}
      <line x1={x} y1={y} x2={lx} y2={ly} stroke="#fff" strokeWidth={3} />
      <circle cx={x} cy={y + drop} r={11} fill={color} stroke="#07101E" strokeWidth={4} />
      <Pill x={pillX + (side === 'r' ? w / 2 : -w / 2)} y={ly} text={label} color={color} />
    </g>
  );
};

export const GeoOverlay: React.FC<{proj: Projector; t: number}> = ({proj, t}) => {
  const out: React.ReactNode[] = [];

  // ব্লব (জেলা/অঞ্চল, প্রতীকী ব্যাসার্ধ)
  BLOBS.forEach((b, i) => {
    const L = life(t, b.at, b.dur, 0.5, 0.4);
    if (!L) return;
    const c = proj.project(b.lng, b.lat);
    const col = b.recolor ? mixHex(b.color, b.recolor.color, prog(t, b.recolor.at - 0.2, b.recolor.at + 0.8)) : b.color;
    const r = b.r * proj.pxPerDeg * easeInOutCubic(L.pin);
    out.push(
      <g key={'b' + i} opacity={L.o}>
        <circle cx={c.x} cy={c.y} r={r} fill={col} fillOpacity={0.45} stroke={col} strokeWidth={4} strokeDasharray="14 10" />
        {b.label && <Leader x={c.x} y={c.y} label={b.label} side={b.side || 'r'} color={col} p={pop(t, L.s)} o={1} t={t} />}
        {b.flag && (() => {
          const FL = life(t, b.flag.at, b.flag.dur, 0.4, 0.3);
          if (!FL) return null;
          const rise = easeOutBack(FL.pin);
          return <g transform={`translate(${c.x - 20} ${c.y - 50 + (1 - rise) * 40}) scale(0.8)`} opacity={FL.o}><FlagShape kind={b.flag.kind} wave={t * 5} /></g>;
        })()}
      </g>
    );
  });

  // পতাকা (ওঠা-নামা, বদল)
  FLAGS.forEach((f, i) => {
    const L = life(t, f.at, f.dur, 0.5, 0.5);
    if (!L) return;
    const c = proj.project(f.lng, f.lat);
    let kind = f.kind, lift = easeOutBack(L.pin);
    if (f.swap) {
      const a = f.swap.at - 0.2;
      if (t >= a && t < a + 0.8) lift = 1 - easeInOutCubic((t - a) / 0.8); // নামছে
      else if (t >= a + 0.8) { kind = f.swap.kind; lift = easeOutBack(clamp((t - a - 0.8) / 0.8)); }
    }
    out.push(
      <g key={'f' + i} opacity={L.o}>
        <circle cx={c.x} cy={c.y} r={7} fill="#fff" stroke="#07101E" strokeWidth={3} />
        <g transform={`translate(${c.x} ${c.y - 100 * lift})`}><FlagShape kind={kind} w={72} wave={t * 5 + i} /></g>
        {f.label && <Leader x={c.x} y={c.y} label={f.label} side={f.side || 'r'} color={C.white} p={pop(t, L.s)} o={1} t={t} />}
      </g>
    );
  });

  // তীর
  ARROWS.forEach((a, i) => {
    const L = life(t, a.at, a.dur, 0.3, 0.4);
    if (!L) return;
    const p0 = proj.project(a.from[0], a.from[1]), p1 = proj.project(a.to[0], a.to[1]);
    const u = easeInOutCubic(clamp(L.local / 1.4));
    const ex = lerp(p0.x, p1.x, u), ey = lerp(p0.y, p1.y, u);
    const ang = Math.atan2(p1.y - p0.y, p1.x - p0.x);
    const head = (x: number, y: number, an: number) => <path d={`M${x} ${y} l${-34 * Math.cos(an - 0.45)} ${-34 * Math.sin(an - 0.45)} M${x} ${y} l${-34 * Math.cos(an + 0.45)} ${-34 * Math.sin(an + 0.45)}`} stroke={a.color} strokeWidth={9} strokeLinecap="round" fill="none" />;
    out.push(
      <g key={'a' + i} opacity={L.o}>
        <line x1={p0.x} y1={p0.y} x2={ex} y2={ey} stroke="#07101E" strokeWidth={16} strokeLinecap="round" />
        <line x1={p0.x} y1={p0.y} x2={ex} y2={ey} stroke={a.color} strokeWidth={9} strokeLinecap="round" />
        {u > 0.98 && head(p1.x, p1.y, ang)}
        {a.double && u > 0.98 && head(p0.x, p0.y, ang + Math.PI)}
        {a.label && u > 0.6 && <Pill x={(p0.x + p1.x) / 2} y={(p0.y + p1.y) / 2 - 56} text={a.label} color={a.color} size={38} />}
      </g>
    );
  });

  // মানুষ-সিলুয়েটের স্রোত
  CROWDS.forEach((cr, i) => {
    const L = life(t, cr.at, cr.dur, 0.6, 0.8);
    if (!L) return;
    const p0 = proj.project(cr.from[0], cr.from[1]), p1 = proj.project(cr.to[0], cr.to[1]);
    const dots = [];
    for (let k = 0; k < cr.count; k++) {
      const u = (((L.local * 0.28 + k / cr.count) % 1) + 1) % 1;
      const jx = Math.sin(k * 12.9) * 14, jy = Math.cos(k * 7.7) * 14;
      dots.push(
        <g key={k} transform={`translate(${lerp(p0.x, p1.x, u) + jx - 11} ${lerp(p0.y, p1.y, u) + jy - 16}) scale(0.26)`} opacity={Math.sin(u * Math.PI)}>
          <Silhouette fill={cr.color} />
        </g>
      );
    }
    out.push(
      <g key={'c' + i} opacity={L.o}>
        <line x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={cr.color} strokeOpacity={0.35} strokeWidth={4} strokeDasharray="4 12" />
        {dots}
      </g>
    );
  });

  // ছোপ (১৭১৩) ও ছিট বিন্দু (১৬২)
  const scatter = (seed: number, count: number, box: number[], fn: (k: number, x: number, y: number, r: number) => void) => {
    const R = rng(seed);
    for (let k = 0; k < count; k++) {
      const lng = box[0] + R() * (box[2] - box[0]), lat = box[1] + R() * (box[3] - box[1]), rr = R();
      const c = proj.project(lng, lat);
      fn(k, c.x, c.y, rr);
    }
  };
  (['amberInTeal', 'tealInAmber'] as const).forEach((key, n) => {
    const P = PATCHES[key];
    const L = life(t, P.at, P.until - P.at + 0.2, 0.8, 0.6);
    if (!L) return;
    const col = key === 'amberInTeal' ? C.ind : C.ben;
    scatter(PATCHES.seed + n, P.count, P.box, (k, x, y, rr) => {
      const p = clamp((L.local - k * 0.04) / 0.5);
      out.push(<circle key={`p${n}-${k}`} cx={x} cy={y} r={(10 + rr * 22) * p} fill={col} fillOpacity={0.8} stroke="#fff" strokeWidth={2} opacity={L.o} />);
    });
  });
  (['amber', 'teal'] as const).forEach((key, n) => {
    const E = ENCLAVES[key];
    const s = E.at - 0.2;
    if (t < s || t > ENCLAVES.until) return;
    const from = key === 'amber' ? C.ind : C.ben, to = key === 'amber' ? C.ben : C.ind;
    const sw = prog(t, ENCLAVES.swapAt - 0.2, ENCLAVES.swapAt - 0.2 + ENCLAVES.swapDur);
    const col = mixHex(from, to, sw);
    scatter(ENCLAVES.seed + n, E.count, E.box, (k, x, y, rr) => {
      const p = clamp((t - s - k * E.stagger) / 0.35);
      if (p <= 0) return;
      const flash = Math.max(0, 1 - Math.abs(sw - 0.5) * 2); // বদলের মুহূর্তে ঝলক
      out.push(<circle key={`e${n}-${k}`} cx={x} cy={y} r={(6 + rr * 3 + flash * 6) * easeOutBack(p)} fill={col} stroke="#fff" strokeWidth={2} />);
    });
  });

  // পিন + লিডার লাইন লেবেল
  PINS.forEach((p, i) => {
    const L = life(t, p.at, p.dur, 0.45, 0.35);
    if (!L) return;
    const c = proj.project(p.lng, p.lat);
    out.push(<Leader key={'p' + i} x={c.x} y={c.y} label={p.label} side={p.side || 'r'} color={p.color || C.white} p={pop(t, L.s)} o={L.o} ring={p.ring} t={t} />);
  });

  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>{out}</svg>;
};

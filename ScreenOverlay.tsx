import React from 'react';
import {C, W, POPUPS, TAGS, COUNTERS, YEARS, CALENDARS, PERSONS, ICONS, FPS} from '../config';
import {clamp, prog, easeOutBack, easeOutExpo, easeInOutCubic, bn, bnGroup, bnCroreLakh, lerp} from '../math';
import {life, pop} from '../ui/anim';
import {AnimatedText} from '../ui/AnimatedText';
import {IconShape, Mark, Silhouette} from '../ui/Icons';
import {HIND} from '../fonts';

const outline = {WebkitTextStroke: '6px #07101E', paintOrder: 'stroke fill' as const, textShadow: '0 4px 18px rgba(0,0,0,0.55)'};
const abs: React.CSSProperties = {position: 'absolute', left: 0, top: 0};

const Popups: React.FC<{t: number}> = ({t}) => (
  <>
    {POPUPS.map((p, i) => {
      const L = life(t, p.at, p.dur, 0.3, 0.28);
      if (!L) return null;
      return (
        <div key={i} style={{...abs, width: W, top: p.y ?? 380, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center'}}>
          <AnimatedText text={p.text} local={L.local} dur={p.dur} size={p.size || 110} color={p.color || C.white} mode={p.mode} />
        </div>
      );
    })}
  </>
);

const SLOT_X = [270, 540, 810];
const Tags: React.FC<{t: number}> = ({t}) => (
  <>
    {TAGS.map((g, i) => {
      const L = life(t, g.at, g.dur, 0.3, 0.28);
      if (!L) return null;
      const short = g.text.length <= 8;
      const x = short ? SLOT_X[g.slot] : W / 2;
      const p = pop(t, L.s);
      return (
        <div key={i} style={{...abs, left: x, top: 1470, transform: `translate(-50%,-50%) scale(${0.8 + 0.2 * p})`, opacity: L.o}}>
          <div style={{background: C.plate, border: `2.5px solid ${g.color || C.white}`, borderRadius: 40, padding: '10px 28px', fontFamily: HIND, fontWeight: 700, fontSize: 38, color: g.color || C.white, fontStyle: g.italic ? 'italic' : 'normal', textAlign: 'center', maxWidth: 880, whiteSpace: 'normal'}}>{g.text}</div>
        </div>
      );
    })}
  </>
);

const Counters: React.FC<{t: number}> = ({t}) => (
  <>
    {COUNTERS.map((c, i) => {
      const L = life(t, c.at, c.dur + 2.2, 0.3, 0.3);
      if (!L) return null;
      const k = easeOutExpo(clamp(L.local / c.dur));
      const v = c.to * k;
      const txt = c.kind === 'croreLakh' ? bnCroreLakh(v >= c.to * 0.999 ? c.to : v) : bnGroup(v);
      const pulse = L.local > c.dur ? 1 + 0.06 * Math.max(0, 1 - (L.local - c.dur) * 3) : 1;
      return (
        <div key={i} style={{...abs, left: c.x, top: c.y, transform: `translate(-50%,-50%) scale(${pulse})`, opacity: L.o, textAlign: 'center', width: 520}}>
          {c.prefix && <div style={{fontFamily: HIND, fontWeight: 700, fontSize: 40, color: C.white, ...outline, WebkitTextStroke: '5px #07101E'}}>{c.prefix}</div>}
          <div style={{fontFamily: HIND, fontWeight: 700, fontSize: c.size, color: c.color, lineHeight: 1.05, ...outline, textShadow: `0 0 28px ${c.color}66`}}>
            {txt}{c.unit && <span style={{fontSize: c.size * 0.38, marginLeft: 10}}>{c.unit}</span>}
          </div>
          <div style={{fontFamily: HIND, fontWeight: 700, fontSize: 34, color: C.white, WebkitTextStroke: '5px #07101E', paintOrder: 'stroke fill'}}>{c.label}</div>
          {c.bar && <div style={{height: 16, width: c.bar * 8 * k, background: c.color, borderRadius: 8, margin: '10px auto 0'}} />}
        </div>
      );
    })}
  </>
);

const YearBadges: React.FC<{t: number}> = ({t}) => (
  <>
    {YEARS.map((y, i) => {
      const L = life(t, y.at, y.until - y.at + LEADFIX, 0.3, 0.3);
      if (!L) return null;
      const u = y.spin ? easeInOutCubic(clamp(L.local / y.spin)) : 1;
      const v = Math.round(lerp(y.from, y.to, u));
      return (
        <div key={i} style={{...abs, left: 60, top: 270, opacity: L.o, transform: `translateX(${(1 - L.pin) * -80}px)`}}>
          <div style={{background: C.plate, border: `3px solid ${C.gold}`, borderRadius: 18, padding: '4px 26px', fontFamily: HIND, fontWeight: 700, fontSize: 70, color: C.gold}}>{bn(v)}</div>
        </div>
      );
    })}
  </>
);
const LEADFIX = 0.2;

const Page: React.FC<{d: any; circleP: number}> = ({d, circleP}) => (
  <div style={{position: 'absolute', inset: 0, background: '#F6EBD2', borderRadius: 18, overflow: 'hidden', boxShadow: '0 14px 40px rgba(0,0,0,0.5)', backfaceVisibility: 'hidden'}}>
    <div style={{background: '#12294A', height: 96, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HIND, fontWeight: 700, fontSize: 52, color: '#fff'}}>{d.month} {bn(d.year)}</div>
    <div style={{position: 'relative', textAlign: 'center', fontFamily: HIND, fontWeight: 700, fontSize: 190, color: '#1A1A1A', lineHeight: 1.15}}>
      {bn(d.day)}
      {d.circle && (
        <svg viewBox="0 0 300 220" style={{position: 'absolute', left: '50%', top: 6, width: 300, height: 220, transform: 'translateX(-50%)'}}>
          <path d="M150 20 C 235 14 285 60 270 118 C 255 178 170 208 110 196 C 40 182 14 120 40 70 C 62 28 120 12 190 22" fill="none" stroke={C.gold} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circleP} />
        </svg>
      )}
    </div>
    {d.note && <div style={{textAlign: 'center', fontFamily: HIND, fontWeight: 700, fontSize: 40, color: '#12294A'}}>{d.note}</div>}
  </div>
);

const Calendars: React.FC<{t: number}> = ({t}) => (
  <>
    {CALENDARS.map((s, si) => {
      const first = s.dates[0].at - 0.2, last = s.dates[s.dates.length - 1];
      const end = last.at - 0.2 + 3.0;
      if (t < first || t > end) return null;
      const lc = Math.max(0, ...s.dates.map((d, i) => (t >= d.at - 0.2 ? i : -1)));
      const d = s.dates[lc];
      const dStart = d.at - 0.2;
      const slide = lc === 0 ? easeOutBack(prog(t, first, first + 0.35)) : 1;
      const exit = clamp((end - t) / 0.28);
      const flipT = lc === 0 ? t - (first + 0.35) : t - dStart;
      const flip = clamp(flipT / 0.5);
      const prev = lc === 0 ? {month: '', year: 0, day: 0, circle: false} : s.dates[lc - 1];
      const circleP = clamp((flipT - 0.5) / 0.6);
      return (
        <div key={si} style={{...abs, left: 600, top: 270, width: 420, height: 400, opacity: exit, transform: `translateY(${(1 - slide) * -140 + (1 - exit) * 40}px)`, perspective: 1000}}>
          <Page d={d} circleP={circleP} />
          {flip < 1 && (
            <div style={{position: 'absolute', inset: 0, transformOrigin: 'top center', transform: `rotateX(${-180 * easeInOutCubic(flip)}deg)`, backfaceVisibility: 'hidden'}}>
              {lc === 0 ? <div style={{position: 'absolute', inset: 0, background: '#F6EBD2', borderRadius: 18, border: '2px solid #D9C8A2'}}><div style={{background: '#12294A', height: 96, borderRadius: '18px 18px 0 0'}} /></div> : <Page d={{...prev, circle: false, note: prev.note}} circleP={1} />}
            </div>
          )}
        </div>
      );
    })}
  </>
);

const Persons: React.FC<{t: number}> = ({t}) => (
  <>
    {PERSONS.map((p, i) => {
      const L = life(t, p.at, p.dur, 0.3, 0.25);
      if (!L) return null;
      const s = pop(t, L.s + 0.3, 14, 120);
      const sc = (L.local < 0.3 ? 0 : s * 1.0) * (1 + 0.03 * clamp((L.local - 1) / 2));
      const R = p.size / 2 - 6, circ = 2 * Math.PI * R;
      const ring = easeInOutCubic(clamp((L.local - 0.5) / 0.5));
      const plate = easeOutBack(clamp((L.local - 0.8) / 0.5));
      return (
        <div key={i} style={{...abs, left: p.x, top: p.y, transform: `translate(-50%,-50%) scale(${sc * L.pout})`, opacity: L.pout, textAlign: 'center'}}>
          <svg width={p.size} height={p.size} viewBox={`0 0 ${p.size} ${p.size}`}>
            <circle cx={p.size / 2} cy={p.size / 2} r={R} fill="#0B1E3D" />
            <g transform={`translate(${p.size * 0.2} ${p.size * 0.16}) scale(${p.size * 0.006})`}><Silhouette fill="#27406B" /></g>
            <text x={p.size / 2} y={p.size * 0.62} textAnchor="middle" fontFamily={HIND} fontWeight={700} fontSize={p.mono === '???' ? p.size * 0.34 : p.size * 0.3} fill="#fff">{p.mono}</text>
            <circle cx={p.size / 2} cy={p.size / 2} r={R} fill="none" stroke={p.color} strokeWidth={9} strokeDasharray={circ} strokeDashoffset={circ * (1 - ring)} transform={`rotate(-90 ${p.size / 2} ${p.size / 2})`} />
          </svg>
          {p.name && (
            <div style={{transform: `translateY(${(1 - plate) * 30}px)`, opacity: plate, marginTop: 6}}>
              <div style={{display: 'inline-block', background: C.plate, border: `3px solid ${p.color}`, borderRadius: 14, padding: '4px 22px', fontFamily: HIND, fontWeight: 700, fontSize: 38, color: '#fff'}}>{p.name}</div>
              {p.sub && <div style={{fontFamily: HIND, fontWeight: 700, fontSize: 30, color: C.gold, ...outline, WebkitTextStroke: '4px #07101E'}}>{p.sub}</div>}
            </div>
          )}
        </div>
      );
    })}
  </>
);

const VB: Record<string, [number, number, number, number]> = {sevenPeople: [-125, 0, 350, 100], handsUp: [-100, -10, 300, 110], questions: [-150, 0, 300, 100]};
const Icons: React.FC<{t: number}> = ({t}) => (
  <>
    {ICONS.map((ic, i) => {
      const L = life(t, ic.at, ic.dur, 0.35, 0.3);
      if (!L) return null;
      const vb = VB[ic.kind] || [0, 0, 100, 100];
      const h = ic.size, w = (ic.size * vb[2]) / vb[3];
      const sc = 0.6 + 0.4 * easeOutBack(L.pin);
      const bob = Math.sin(t * 3 + i) * 4;
      const markP = ic.mark ? easeOutBack(clamp((t - ic.mark.at + 0.2) / 0.3)) : 0;
      return (
        <div key={i} style={{...abs, left: ic.x - w / 2, top: ic.y - h / 2 + bob, width: w, opacity: L.o, transform: `scale(${sc})`, transformOrigin: 'center'}}>
          <svg width={w} height={h} viewBox={`${vb[0]} ${vb[1]} ${vb[2]} ${vb[3]}`} style={{overflow: 'visible'}}>
            <IconShape kind={ic.kind} color={ic.color} t={L.local} />
            {ic.mark && <g transform={`translate(${vb[0] + vb[2] - 100} ${vb[1]})`}><Mark kind={ic.mark.kind} p={markP} /></g>}
          </svg>
          {ic.label && <div style={{textAlign: 'center', fontFamily: HIND, fontWeight: 700, fontSize: 40, color: C.gold, WebkitTextStroke: '5px #07101E', paintOrder: 'stroke fill', marginTop: 4}}>{ic.label}</div>}
        </div>
      );
    })}
  </>
);

export const ScreenOverlay: React.FC<{t: number}> = ({t}) => (
  <div style={{position: 'absolute', inset: 0}}>
    <YearBadges t={t} />
    <Calendars t={t} />
    <Persons t={t} />
    <Icons t={t} />
    <Counters t={t} />
    <Tags t={t} />
    <Popups t={t} />
  </div>
);

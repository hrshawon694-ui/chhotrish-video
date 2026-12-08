import React from 'react';
import {C, W, H, NESTED, TREATY, CLOCK, RAIN, CORRIDOR, OUTRO, INTRO, CREDIT, VOICE_SEC, TOTAL_FRAMES, FPS} from '../config';
import {clamp, prog, easeOutBack, easeOutExpo, easeInOutCubic, bn, rng, lerp} from '../math';
import {life, pop} from '../ui/anim';
import {AnimatedText} from '../ui/AnimatedText';
import {IconShape, FlagShape, BdFlagShape, Silhouette, Mark} from '../ui/Icons';
import {HIND} from '../fonts';

const abs: React.CSSProperties = {position: 'absolute', left: 0, top: 0};
const txt = (size: number, color: string): React.CSSProperties => ({fontFamily: HIND, fontWeight: 700, fontSize: size, color, WebkitTextStroke: '5px #07101E', paintOrder: 'stroke fill'});

// ---------- দৃশ্য ১: ৩৬ দিন কাউন্টার (কালো পর্দা) ----------
export const Intro: React.FC<{t: number}> = ({t}) => {
  if (t > INTRO.until) return null;
  const veil = 1 - prog(t, 1.6, INTRO.until);
  const v = Math.round(INTRO.countTo * easeOutExpo(clamp(t / INTRO.countDur)));
  const s = 1 + 0.05 * Math.sin(clamp(t / INTRO.countDur) * Math.PI);
  return (
    <div style={{...abs, width: W, height: H, background: C.bg, opacity: veil}}>
      <div style={{...abs, width: W, top: 800, textAlign: 'center', transform: `scale(${s})`, ...txt(240, C.white), WebkitTextStroke: '0px', textShadow: '0 0 40px rgba(255,255,255,0.35)'}}>
        {bn(v)}<span style={{fontSize: 110, marginLeft: 20}}>{INTRO.unit}</span>
      </div>
    </div>
  );
};

// ---------- দৃশ্য ১২: দাহালা খাগড়াবাড়ি — স্তরে স্তরে জুম ----------
const logLerp = (a: number, b: number, u: number) => Math.exp(lerp(Math.log(a), Math.log(b), u));
export const Nested: React.FC<{t: number}> = ({t}) => {
  const N = NESTED;
  const L = life(t, N.at, N.until - N.at, 0.6, 0.6);
  if (!L) return null;
  const P = N.panel;
  const segs = [
    {start: N.stageAt[1] - 0.2, from: N.zooms[0], to: N.zooms[1]},
    {start: N.stageAt[2] - 0.2, from: N.zooms[1], to: N.zooms[2]},
    {start: N.stageAt[3] - 0.2, from: N.zooms[2], to: N.zooms[3]},
    {start: N.backAt - 0.2, from: N.zooms[3], to: N.zooms[0]},
    {start: N.outAt - 0.2, from: N.zooms[0], to: N.zooms[3]},
  ];
  let z = N.zooms[0];
  for (const sg of segs) {
    if (t >= sg.start) z = logLerp(sg.from, sg.to, easeInOutCubic(clamp((t - sg.start) / N.zoomDur)));
  }
  const sq = N.sizes[0] * N.zooms[0]; // স্টেজ-০-তে ছোট বর্গের পিক্সেল
  const pw = (sq * N.pitchMeters[0]) / N.squareMeters, ph = (sq * N.pitchMeters[1]) / N.squareMeters;
  const pitchL = life(t, N.pitchAt, N.pitchUntil - N.pitchAt, 0.6, 0.4);
  const juteL = life(t, N.juteAt, N.until - N.juteAt - 1, 0.35, 0.4);
  const farmerL = life(t, N.farmerAt, N.until - N.farmerAt - 0.5, 0.35, 0.4);
  const half = N.sizes.slice(0, 3).map((s) => (s * N.zooms[3]) / 2);
  const home = N.homePx;
  const pathP = easeInOutCubic(clamp((t - (N.pathAt - 0.2)) / N.pathDur));
  const marks = half.map((h) => ({x: -h, y: (home[1] / home[0]) * -h, u: 1 - h / -home[0]}));
  const cx = W / 2, cy = N.cy;
  return (
    <div style={{...abs, width: W, height: H, opacity: L.o}}>
      <div style={{...abs, left: cx - P / 2, top: cy - P / 2, width: P, height: P, borderRadius: 28, overflow: 'hidden', background: '#0B1830', border: '4px solid #2B4468'}}>
        <div style={{...abs, left: P / 2, top: P / 2}}>
          {[3, 2, 1, 0].map((k) => {
            const a = prog(t, N.stageAt[k] - 0.2, N.stageAt[k] + 0.3);
            const s = N.sizes[k] * z;
            return <div key={k} style={{position: 'absolute', left: -s / 2, top: -s / 2, width: s, height: s, background: N.colors[k], opacity: a, border: '3px solid #07101E', boxSizing: 'border-box'}} />;
          })}
          {pitchL && (
            <svg width={pw} height={ph} viewBox="0 0 105 68" style={{position: 'absolute', left: -pw / 2 + (1 - pitchL.pin) * -300, top: -ph / 2, opacity: pitchL.o}}>
              <g fill="none" stroke="#fff" strokeWidth={0.7}>
                <rect x={0.5} y={0.5} width={104} height={67} /><line x1={52.5} y1={0.5} x2={52.5} y2={67.5} /><circle cx={52.5} cy={34} r={9.15} />
                <rect x={0.5} y={13.8} width={16.5} height={40.3} /><rect x={88} y={13.8} width={16.5} height={40.3} />
              </g>
            </svg>
          )}
          {juteL && (
            <svg width={sq * 0.7} height={sq * 0.5} viewBox="0 0 100 100" style={{position: 'absolute', left: -sq * 0.35, top: -sq * 0.2, opacity: juteL.o}}>
              <IconShape kind="jute" color="#07101E" t={juteL.local} />
            </svg>
          )}
          {farmerL && (
            <svg width={120} height={120} viewBox="0 0 100 100" style={{position: 'absolute', left: home[0] - 60, top: home[1] - 90, opacity: farmerL.o}}>
              <Silhouette fill="#fff" />
            </svg>
          )}
          {t >= N.pathAt - 0.2 && (
            <svg width={P} height={P} viewBox={`${-P / 2} ${-P / 2} ${P} ${P}`} style={{position: 'absolute', left: -P / 2, top: -P / 2, overflow: 'visible'}}>
              <line x1={home[0]} y1={home[1]} x2={lerp(home[0], 0, pathP)} y2={lerp(home[1], 0, pathP)} stroke="#fff" strokeWidth={7} strokeDasharray="4 16" strokeLinecap="round" />
              {marks.map((m, i) => {
                const mp = easeOutBack(clamp((pathP - m.u) / 0.08 + 0.001));
                return pathP >= m.u ? <g key={i} transform={`translate(${m.x} ${m.y}) scale(${0.45 * mp}) translate(-78 -24)`}><Mark kind="x" p={1} /></g> : null;
              })}
            </svg>
          )}
        </div>
      </div>
      {pitchL && <div style={{...abs, width: W, top: cy + P / 2 + 28, textAlign: 'center', opacity: pitchL.o, ...txt(40, C.gold)}}>{NESTED.labels.sq}</div>}
      {t > N.stageAt[0] - 0.4 && t < N.stageAt[0] + 6 && (
        <div style={{...abs, width: W, top: cy - P / 2 - 70, display: 'flex', justifyContent: 'center', gap: 20, opacity: prog(t, N.stageAt[0] - 0.4, N.stageAt[0]) * (1 - prog(t, N.stageAt[0] + 5, N.stageAt[0] + 6))}}>
          <span style={{...txt(34, C.ind)}}>■ ভারতের জমি</span><span style={{...txt(34, C.ben)}}>■ বাংলাদেশের জমি</span>
        </div>
      )}
    </div>
  );
};

// ---------- দৃশ্য ১৩: চুক্তি ----------
export const Treaty: React.FC<{t: number}> = ({t}) => {
  const T = TREATY;
  const L = life(t, T.at, T.until - T.at, 0.5, 0.5);
  if (!L) return null;
  const sig = (a: number) => clamp((t - a) / 1.0);
  const bd = easeOutBack(clamp((t - T.bdTickAt + 0.2) / 0.35));
  const inn = easeOutBack(clamp((t - T.inTickAt + 0.2) / 0.35));
  const spin = t >= T.clockAt - 0.2 && t < T.inTickAt;
  const clockT = spin ? (t - T.clockAt) * 2.0 : 0;
  const row = (y: number, flag: React.ReactNode, name: string, p: number, label: string) => (
    <g transform={`translate(0 ${y})`}>
      {flag}
      <text x={110} y={22} fontFamily={HIND} fontWeight={700} fontSize={46} fill="#12294A">{name}</text>
      <rect x={470} y={-10} width={60} height={60} rx={10} fill="none" stroke="#12294A" strokeWidth={5} />
      {p > 0 && <path d="M480 22 L496 38 L524 4" stroke={C.ben} strokeWidth={10} fill="none" strokeLinecap="round" transform={`scale(${p})`} style={{transformOrigin: '500px 22px'}} />}
      {p > 0 && <text x={0} y={92} fontFamily={HIND} fontWeight={700} fontSize={36} fill="#12294A" opacity={clamp(p)}>{label}</text>}
    </g>
  );
  return (
    <div style={{...abs, width: W, height: H, opacity: L.o}}>
      <svg width={W} height={H}>
        <g transform={`translate(${W / 2 - 340} ${T.y - 300 + (1 - L.pin) * 60})`}>
          <rect width={680} height={560} rx={16} fill="#F6EBD2" stroke="#D9C8A2" strokeWidth={4} />
          <g transform="translate(70 90)">
            {row(0, <g transform="translate(0 -10)"><BdFlagShape w={80} /></g>, 'বাংলাদেশ', bd, 'অনুমোদন: ১৯৭৪')}
            {row(190, <g transform="translate(0 -14) scale(1)"><g transform="translate(0 0)"><FlagShape kind="IND" w={80} /></g></g>, 'ভারত', inn, 'অনুমোদন: মে ২০১৫')}
          </g>
          <path d={`M90 500 q 30 -50 60 0 t 60 0 t 60 0`} fill="none" stroke="#12294A" strokeWidth={5} strokeDasharray={1} pathLength={1} strokeDashoffset={1 - sig(T.at + 0.4)} />
          <path d={`M390 500 q 30 -50 60 0 t 60 0 t 60 0`} fill="none" stroke="#12294A" strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sig(T.at + 1.2)} />
        </g>
        <g transform={`translate(${W / 2 - 90} ${T.y - 520}) scale(1.8)`} opacity={t >= T.clockAt - 0.2 ? 1 : 0}>
          <IconShape kind="clock" color={C.gold} t={clockT} />
        </g>
      </svg>
    </div>
  );
};

// ---------- দৃশ্য ১৫: মধ্যরাতের ঘড়ি ----------
export const DigitalClock: React.FC<{t: number}> = ({t}) => {
  const L = life(t, CLOCK.at, CLOCK.until - CLOCK.at, 0.4, 0.5);
  if (!L) return null;
  const mid = t >= CLOCK.midnightAt - 0.2;
  const flash = Math.max(0, 1 - Math.abs(t - (CLOCK.midnightAt - 0.2)) * 2.2);
  return (
    <div style={{...abs, width: W, top: CLOCK.y, transform: 'translateY(-50%)', textAlign: 'center', opacity: L.o}}>
      <div style={{display: 'inline-block', background: '#050B14', border: `4px solid ${C.gold}`, borderRadius: 24, padding: '14px 50px', boxShadow: `0 0 ${20 + flash * 80}px ${C.gold}88`}}>
        <div style={{...txt(52, C.white), WebkitTextStroke: '0'}}>{CLOCK.dateText}</div>
        <div style={{fontFamily: HIND, fontWeight: 700, fontSize: 190, color: C.gold, lineHeight: 1.05}}>{mid ? '১২:০০' : '১১:৫৯'}</div>
      </div>
    </div>
  );
};

// ---------- বৃষ্টির সরল স্ট্রোক ----------
export const Rain: React.FC<{t: number}> = ({t}) => {
  const L = life(t, RAIN.at, RAIN.until - RAIN.at, 0.8, 0.8);
  if (!L) return null;
  const R = rng(7);
  const lines = [];
  for (let i = 0; i < 46; i++) {
    const x = R() * (W + 200) - 100, sp = 900 + R() * 600, off = R() * H;
    const y = ((t * sp + off) % (H + 160)) - 80;
    lines.push(<line key={i} x1={x} y1={y} x2={x - 18} y2={y + 70} stroke={C.river} strokeWidth={3} strokeLinecap="round" opacity={0.45} />);
  }
  return <svg width={W} height={H} style={{...abs, opacity: L.o}}>{lines}</svg>;
};

// ---------- দৃশ্য ১৬: দহগ্রাম–আঙ্গারপোতা (প্রতীকী চিত্র) ----------
export const Corridor: React.FC<{t: number}> = ({t}) => {
  const L = life(t, CORRIDOR.at, CORRIDOR.until - CORRIDOR.at, 0.6, 0.6);
  if (!L) return null;
  const draw = easeInOutCubic(clamp((t - (271.58 - 0.2)) / 1.2));
  const meas = easeOutBack(clamp((t - (CORRIDOR.measureAt - 0.2)) / 0.4));
  const pw = 920, ph = 560;
  const blob = pop(t, CORRIDOR.at - 0.2 + 0.3);
  return (
    <div style={{...abs, width: W, height: H, opacity: L.o}}>
      <svg width={W} height={H}>
        <g transform={`translate(${W / 2 - pw / 2} ${CORRIDOR.y - ph / 2})`}>
          <rect width={pw} height={ph} rx={28} fill={C.ind} fillOpacity={0.9} stroke="#2B4468" strokeWidth={4} />
          <rect x={0} y={0} width={230} height={ph} rx={28} fill={C.ben} />
          <rect x={200} y={0} width={60} height={ph} fill={C.ben} />
          <g transform={`translate(700 ${ph / 2}) scale(${blob})`}><ellipse rx={150} ry={120} fill={C.ben} stroke="#07101E" strokeWidth={5} /></g>
          <line x1={250} y1={ph / 2} x2={lerp(250, 550, draw)} y2={ph / 2} stroke={C.ben} strokeWidth={26} strokeLinecap="butt" />
          <rect x={250} y={ph / 2 - 13} width={lerp(0, 300, draw)} height={26} fill={C.ben} stroke="#07101E" strokeWidth={4} />
          <g opacity={clamp(meas)} transform={`translate(0 ${ph / 2 + 70})`}>
            <line x1={250} y1={0} x2={550} y2={0} stroke="#fff" strokeWidth={6} /><line x1={250} y1={-16} x2={250} y2={16} stroke="#fff" strokeWidth={6} /><line x1={550} y1={-16} x2={550} y2={16} stroke="#fff" strokeWidth={6} />
            <text x={400} y={62} textAnchor="middle" fontFamily={HIND} fontWeight={700} fontSize={64} fill="#fff" stroke="#07101E" strokeWidth={8} paintOrder="stroke">{CORRIDOR.label}</text>
          </g>
          <text x={pw - 24} y={ph - 18} textAnchor="end" fontFamily={HIND} fontWeight={700} fontSize={26} fill="#07101E" opacity={0.8}>(প্রতীকী চিত্র, মাপ-অনুপাত নয়)</text>
        </g>
      </svg>
    </div>
  );
};

// ---------- সমাপ্তি ----------
export const Outro: React.FC<{t: number}> = ({t}) => {
  const veil = prog(t, OUTRO.fadeAt, OUTRO.fadeAt + 1.1);
  const L = life(t, OUTRO.textAt + 0.2, 99, 0.3, 0.1);
  const credit = prog(t, 283, 285) * 0.7;
  return (
    <>
      {veil > 0 && <div style={{...abs, width: W, height: H, background: '#050B14', opacity: veil}} />}
      {L && (
        <div style={{...abs, width: W, top: 860, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
          <AnimatedText text={OUTRO.text1} local={L.local} dur={99} size={120} color={C.white} mode="word" />
          <AnimatedText text={OUTRO.text2} local={Math.max(0, L.local - 0.5)} dur={99} size={120} color={C.gold} mode="word" />
        </div>
      )}
      <div style={{...abs, left: 40, top: H - 400 - 40, fontFamily: 'Inter, Arial, sans-serif', fontWeight: 500, fontSize: 19, color: '#fff', opacity: credit}}>{CREDIT}</div>
    </>
  );
};

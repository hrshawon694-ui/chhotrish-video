import React from 'react';
import {C} from '../config';
import {HIND} from '../fonts';

// সব আইকন ১০০×১০০ ভিউবক্সে, ফ্ল্যাট, পুরু আউটলাইন; t = সেকেন্ডে স্থানীয় সময় (নড়াচড়ার জন্য)
const Person: React.FC<{x?: number; y?: number; s?: number; fill: string; up?: boolean}> = ({x = 0, y = 0, s = 1, fill, up}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <circle cx={50} cy={30} r={13} />
    <path d="M24 86 Q24 52 50 52 Q76 52 76 86 Z" />
    {up && <path d="M28 60 L14 28 M72 60 L86 28" stroke={fill} strokeWidth={9} strokeLinecap="round" fill="none" />}
  </g>
);
export const Silhouette = Person;

export const IconShape: React.FC<{kind: string; color: string; t: number}> = ({kind, color, t}) => {
  const sw = 6;
  const st = {stroke: color, strokeWidth: sw, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  switch (kind) {
    case 'clock':
      return (<g><circle cx={50} cy={50} r={38} {...st} /><line x1={50} y1={50} x2={50} y2={26} {...st} transform={`rotate(${t * 360} 50 50)`} /><line x1={50} y1={50} x2={66} y2={50} {...st} transform={`rotate(${t * 30} 50 50)`} /></g>);
    case 'radio':
      return (<g><rect x={18} y={40} width={64} height={40} rx={8} {...st} /><circle cx={38} cy={60} r={9} {...st} /><line x1={58} y1={52} x2={72} y2={52} {...st} /><line x1={58} y1={64} x2={72} y2={64} {...st} /><line x1={60} y1={40} x2={80} y2={14} {...st} />{[0, 1, 2].map((i) => <path key={i} d={`M${24 - i * 0} 30`} />)}{[0, 1].map((i) => <circle key={i} cx={50} cy={22} r={8 + ((t * 20 + i * 9) % 18)} {...st} opacity={1 - ((t * 20 + i * 9) % 18) / 18} strokeWidth={3} />)}</g>);
    case 'scroll':
      return (<g><path d="M24 20 H72 V74 Q72 84 82 84 H34 Q24 84 24 74 Z" {...st} /><path d="M24 20 Q14 20 14 30 H24" {...st} /><line x1={36} y1={36} x2={60} y2={36} {...st} /><line x1={36} y1={48} x2={60} y2={48} {...st} /><line x1={36} y1={60} x2={52} y2={60} {...st} /></g>);
    case 'cards':
      return (<g><rect x={20} y={20} width={38} height={54} rx={5} {...st} transform="rotate(-12 39 47)" /><rect x={42} y={26} width={38} height={54} rx={5} {...st} transform="rotate(10 61 53)" /><path d="M61 42 l7 10 l-7 10 l-7 -10 z" fill={color} /></g>);
    case 'chess':
      return (<g><path d="M34 84 H66 M38 84 L42 56 H58 L62 84" {...st} /><circle cx={50} cy={42} r={11} {...st} /><line x1={50} y1={14} x2={50} y2={28} {...st} /><line x1={43} y1={20} x2={57} y2={20} {...st} /></g>);
    case 'school':
      return (<g><path d="M14 40 L50 18 L86 40 Z" {...st} /><rect x={24} y={40} width={52} height={40} {...st} /><rect x={42} y={56} width={16} height={24} {...st} /></g>);
    case 'hospital':
      return (<g><rect x={20} y={22} width={60} height={60} rx={8} {...st} /><line x1={50} y1={36} x2={50} y2={68} {...st} /><line x1={34} y1={52} x2={66} y2={52} {...st} /></g>);
    case 'bolt':
      return (<path d="M56 10 L26 56 H48 L42 90 L76 40 H54 Z" {...st} />);
    case 'house':
      return (<g><path d="M14 48 L50 18 L86 48" {...st} /><rect x={26} y={46} width={48} height={36} {...st} /><rect x={44} y={60} width={14} height={22} {...st} /></g>);
    case 'wave':
      return (<g>{[30, 50, 70].map((y, i) => <path key={i} d={`M12 ${y} q 12 -${12 + Math.sin(t * 4 + i) * 3} 19 0 t 19 0 t 19 0 t 19 0`} {...st} />)}</g>);
    case 'jute':
      return (<g>{[24, 50, 76].map((x, i) => <g key={i} transform={`rotate(${Math.sin(t * 2 + i) * 4} ${x} 86)`}><line x1={x} y1={86} x2={x} y2={22} {...st} />{[36, 52, 68].map((y) => <path key={y} d={`M${x} ${y} l-12 -8 M${x} ${y} l12 -8`} {...st} />)}</g>)}</g>);
    case 'family':
      return (<g><Person x={-14} y={6} s={0.7} fill={color} /><Person x={28} y={6} s={0.7} fill={color} /><Person x={7} y={32} s={0.5} fill={color} /></g>);
    case 'person':
      return <Person fill={color} />;
    case 'candle':
      return (<g><rect x={38} y={44} width={24} height={44} rx={4} {...st} /><path d={`M50 ${36 - Math.sin(t * 9) * 2} q -12 -12 0 -28 q 12 16 0 28 z`} fill={color} stroke="none" /></g>);
    case 'handsUp':
      return (<g>{[0, 1, 2, 3, 4].map((i) => <Person key={i} x={-6 + i * 38 - 80} y={-Math.abs(Math.sin(t * 3 + i)) * 4} s={0.55} fill={color} up />)}</g>);
    case 'boyId':
      return (<g><Person x={-8} y={0} s={0.9} fill={color} /><rect x={50} y={58} width={34} height={24} rx={4} fill="#07101E" stroke={color} strokeWidth={4} transform={`translate(${Math.min(1, t) * -10} 0)`} /></g>);
    case 'sevenPeople':
      return (<g>{[0, 1, 2, 3, 4, 5, 6].map((i) => <Person key={i} x={-110 + i * 50} y={0} s={0.5} fill={i === 3 ? color : '#4A5C78'} />)}</g>);
    case 'questions':
      return (<g>{[0, 1, 2, 3, 4].map((i) => {
        const p = ((t * 0.9 + i * 0.35) % 1.6) / 1.6;
        return <text key={i} x={-120 + i * 60} y={90 - p * 70} fontSize={60} fontFamily={HIND} fontWeight={700} fill={color} opacity={Math.sin(p * Math.PI)} textAnchor="middle">?</text>;
      })}</g>);
    default:
      return null;
  }
};

export const Mark: React.FC<{kind: 'x' | 'tick'; p: number}> = ({kind, p}) => (
  <g opacity={p}>
    <circle cx={78} cy={24} r={22} fill={kind === 'x' ? '#C8202A' : C.ben} stroke="#07101E" strokeWidth={4} />
    {kind === 'x' ? <path d="M68 14 L88 34 M88 14 L68 34" stroke="#fff" strokeWidth={6} strokeLinecap="round" /> : <path d="M67 24 L75 32 L90 15" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" />}
  </g>
);

// সরল আঁকা পতাকা (নিজস্ব ভেক্টর)
export const FlagShape: React.FC<{kind: 'PAK' | 'IND'; w?: number; wave?: number}> = ({kind, w = 70, wave = 0}) => {
  const h = (w * 2) / 3;
  return (
    <g>
      <line x1={0} y1={0} x2={0} y2={h * 2.1} stroke="#E8EEF7" strokeWidth={4} strokeLinecap="round" />
      <g transform={`skewY(${Math.sin(wave) * 4})`}>
        {kind === 'IND' ? (
          <g>
            <rect x={0} y={0} width={w} height={h / 3} fill="#FF9933" />
            <rect x={0} y={h / 3} width={w} height={h / 3} fill="#FFFFFF" />
            <rect x={0} y={(2 * h) / 3} width={w} height={h / 3} fill="#138808" />
            <circle cx={w / 2} cy={h / 2} r={h / 8} fill="none" stroke="#1A3A8A" strokeWidth={2} />
          </g>
        ) : (
          <g>
            <rect x={0} y={0} width={w} height={h} fill="#01411C" />
            <rect x={0} y={0} width={w / 4} height={h} fill="#FFFFFF" />
            <circle cx={w * 0.62} cy={h / 2} r={h * 0.27} fill="#fff" />
            <circle cx={w * 0.68} cy={h / 2} r={h * 0.23} fill="#01411C" />
            <circle cx={w * 0.78} cy={h * 0.36} r={h * 0.06} fill="#fff" />
          </g>
        )}
      </g>
    </g>
  );
};
export const BdFlagShape: React.FC<{w?: number}> = ({w = 60}) => (
  <g>
    <rect x={0} y={0} width={w} height={(w * 3) / 5} fill="#006A4E" rx={3} />
    <circle cx={w * 0.45} cy={(w * 3) / 10} r={w * 0.18} fill="#F42A41" />
  </g>
);

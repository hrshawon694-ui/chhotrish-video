import React from 'react';
import {FPS} from '../config';
import {graphemes, clamp} from '../math';
import {pop} from './anim';
import {HIND} from '../fonts';

const DIRS = [[0, -60], [0, 60], [-60, 0], [60, 0], [-40, -40], [40, 40]];
type Props = {text: string; local: number; dur: number; size: number; color: string; mode?: 'char' | 'word'; italic?: boolean; stroke?: number};

// বাংলা grapheme ধরে ধরে (যুক্তাক্ষর ভাঙে না) বা শব্দ ধরে অ্যানিমেশন; প্রস্থান ০.২৮s
export const AnimatedText: React.FC<Props> = ({text, local, dur, size, color, mode = 'char', italic, stroke = 8}) => {
  const exitStart = dur - 0.28;
  const exit = clamp((local - exitStart) / 0.28);
  const units = mode === 'word' ? text.split(' ').map((w, i, a) => (i < a.length - 1 ? w + ' ' : w)) : graphemes(text);
  const gap = mode === 'word' ? 0.1 : 0.045;
  return (
    <div
      style={{
        fontFamily: HIND, fontWeight: 700, fontSize: size, color, textAlign: 'center', lineHeight: 1.15,
        fontStyle: italic ? 'italic' : 'normal', whiteSpace: 'pre-wrap', maxWidth: 900,
        WebkitTextStroke: `${stroke}px #07101E`, paintOrder: 'stroke fill',
        textShadow: '0 6px 24px rgba(0,0,0,0.6)', opacity: 1 - exit, transform: `translateY(${exit * 24}px)`,
      }}
    >
      {units.map((u, i) => {
        const st = i * gap;
        const p = pop(local, st);
        const o = clamp((local - st) / 0.2);
        const d = mode === 'word' ? [0, 50] : DIRS[i % DIRS.length];
        return (
          <span key={i} style={{display: 'inline-block', opacity: o, transform: `translate(${d[0] * (1 - p)}px, ${d[1] * (1 - p)}px) scale(${0.7 + 0.3 * p})`, filter: `blur(${(1 - o) * 6}px)`}}>
            {u}
          </span>
        );
      })}
    </div>
  );
};

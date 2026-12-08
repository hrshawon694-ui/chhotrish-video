import React from 'react';
import {C, W, H, FILLS, LINES, RIVERS, DIMS} from '../config';
import {Projector, polysToPath, partialPolylines, toLocal, easeInOutCubic, prog, clamp} from '../math';
import geo from '../data/geo.json';

const G: any = geo;
const cache: Record<string, string> = {};
const pathFor = (key: string) => {
  if (cache[key] !== undefined) return cache[key];
  const polys = G.countries?.[key] || G.regions?.[key] || [];
  return (cache[key] = polysToPath(polys));
};
const lineSource = (src: string): number[][][] => (src === 'border' ? G.border || [] : RIVERS[src] ? [RIVERS[src]] : []);

export const BaseMap: React.FC<{proj: Projector; t: number}> = ({proj, t}) => {
  const step = proj.zoom < 6 ? 5 : proj.zoom < 8 ? 1 : 0.5;
  const grid: JSX.Element[] = [];
  const x0 = Math.floor(55 / step) * step, x1 = 106, y0 = 0, y1 = 45;
  const ya = toLocal(0, y0)[1], yb = toLocal(0, y1)[1];
  for (let lng = x0; lng <= x1; lng += step) {
    const x = toLocal(lng, 0)[0];
    grid.push(<line key={'v' + lng} x1={x} x2={x} y1={ya} y2={yb} />);
  }
  const xa = toLocal(x0, 0)[0], xb = toLocal(x1, 0)[0];
  for (let lat = y0; lat <= y1; lat += step) {
    const y = toLocal(0, lat)[1];
    grid.push(<line key={'h' + lat} y1={y} y2={y} x1={xa} x2={xb} />);
  }
  const dim = DIMS.reduce((a, d) => {
    const f = Math.min(prog(t, d.at - 0.2, d.at + 0.6), 1 - prog(t, d.until - 0.2, d.until + 0.5));
    return Math.max(a, f * d.amount);
  }, 0);
  const vp = {vectorEffect: 'non-scaling-stroke' as const};
  return (
    <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
      <rect width={W} height={H} fill={C.bg} />
      <g transform={proj.groupTransform}>
        <g stroke={C.grid} strokeWidth={1} {...vp}>{grid.map((g) => React.cloneElement(g, {vectorEffect: 'non-scaling-stroke'}))}</g>
        {Object.keys(G.countries || {}).map((k) => (
          <path key={k} d={pathFor(k)} fill={C.land} stroke={C.landStroke} strokeWidth={1.5} strokeLinejoin="round" fillRule="evenodd" {...vp} />
        ))}
        {FILLS.map((f, i) => {
          const s = f.at - 0.2;
          if (t < s || t > f.until + 0.6) return null;
          const fadeIn = prog(t, s + 0.3, s + 1.1); // আউটলাইন আগে, ফিল পরে
          const outl = prog(t, s, s + 0.8);
          const out = 1 - prog(t, f.until, f.until + 0.6);
          const a = f.alphaTo ? f.alpha + (f.alphaTo.alpha - f.alpha) * prog(t, f.alphaTo.at - 0.2, f.alphaTo.at + 0.8) : f.alpha;
          return (
            <g key={i} opacity={out}>
              {f.keys.map((k) => (
                <path key={k} d={pathFor(k)} fill={f.color} fillOpacity={a * fadeIn} stroke={f.color} strokeOpacity={outl} strokeWidth={3.5} fillRule="evenodd" strokeLinejoin="round" {...vp} />
              ))}
            </g>
          );
        })}
        {LINES.map((l, i) => {
          const s = l.at - 0.2;
          if (t < s || t > l.until + 0.5) return null;
          const f = l.draw <= 0.02 ? 1 : easeInOutCubic(clamp((t - s) / l.draw));
          const out = 1 - prog(t, l.until, l.until + 0.5);
          const {d, head} = partialPolylines(lineSource(l.src), f);
          if (!d) return null;
          return (
            <g key={i} opacity={l.alpha * out} fill="none" strokeLinecap="round" strokeLinejoin="round">
              {l.glow && <path d={d} stroke={l.color} strokeWidth={l.width * 3.2} strokeOpacity={0.28} {...vp} />}
              <path d={d} stroke={l.color} strokeWidth={l.width} {...vp} />
              {l.head && head && f < 1 && <circle cx={head[0]} cy={head[1]} r={7 / proj.scale} fill="#fff" />}
            </g>
          );
        })}
      </g>
      <rect width={W} height={H} fill={C.bg} opacity={dim} />
    </svg>
  );
};

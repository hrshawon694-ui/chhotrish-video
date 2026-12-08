import {spring} from 'remotion';
import {FPS, LEAD} from '../config';
import {clamp} from '../math';

// শব্দের LEAD আগে ঢোকে; dur পরে ফেড-আউট
export const life = (t: number, at: number, dur: number, inD = 0.35, outD = 0.28) => {
  const s = at - LEAD;
  const e = s + dur;
  if (t < s || t > e) return null;
  const pin = clamp((t - s) / inD);
  const pout = clamp((e - t) / outD);
  return {s, e, local: t - s, pin, pout, o: Math.min(pin, pout)};
};
export const pop = (t: number, s: number, damping = 14, stiffness = 120) =>
  spring({frame: Math.max(0, (t - s) * FPS), fps: FPS, config: {damping, stiffness}});

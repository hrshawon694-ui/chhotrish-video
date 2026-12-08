import {CAMERA} from '../config';
import {easeInOutCubic, lerp, Cam} from '../math';

// কীফ্রেমের মাঝে easeInOutCubic; হোল্ডেও ধীর ড্রিফট (কখনো স্থির নয়)
export const getCam = (t: number): Cam => {
  let a = CAMERA[0], b = CAMERA[CAMERA.length - 1];
  if (t <= a.t) b = a;
  else if (t >= b.t) a = b;
  else {
    for (let i = 0; i < CAMERA.length - 1; i++) {
      if (t >= CAMERA[i].t && t <= CAMERA[i + 1].t) { a = CAMERA[i]; b = CAMERA[i + 1]; break; }
    }
  }
  const u = b.t === a.t ? 0 : easeInOutCubic((t - a.t) / (b.t - a.t));
  const zoom = lerp(a.zoom, b.zoom, u);
  const k = 1 / Math.pow(2, zoom - 6); // জুম অনুযায়ী ড্রিফটের ডিগ্রি
  return {
    zoom: zoom + 0.035 * Math.sin(t * 0.45),
    lng: lerp(a.lng, b.lng, u) + 0.35 * k * Math.sin(t * 0.31),
    lat: lerp(a.lat, b.lat, u) + 0.25 * k * Math.cos(t * 0.27),
  };
};

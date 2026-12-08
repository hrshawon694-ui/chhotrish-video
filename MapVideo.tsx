import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {FPS} from './config';
import {makeProjector} from './math';
import {getCam} from './map/camera';
import {BaseMap} from './map/BaseMap';
import {GeoOverlay} from './layers/GeoOverlay';
import {ScreenOverlay} from './layers/ScreenOverlay';
import {Intro, Nested, Treaty, DigitalClock, Rain, Corridor, Outro} from './layers/Panels';
import './fonts';

export const MapVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const proj = makeProjector(getCam(t));
  return (
    <AbsoluteFill style={{background: '#0E1A2B'}}>
      <Audio src={staticFile('voice.mp3')} />
      <BaseMap proj={proj} t={t} />
      <GeoOverlay proj={proj} t={t} />
      <Nested t={t} />
      <Treaty t={t} />
      <Corridor t={t} />
      <Rain t={t} />
      <DigitalClock t={t} />
      <ScreenOverlay t={t} />
      <Outro t={t} />
      <Intro t={t} />
    </AbsoluteFill>
  );
};

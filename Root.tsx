import React from 'react';
import {Composition} from 'remotion';
import {MapVideo} from './MapVideo';
import {FPS, W, H, TOTAL_FRAMES} from './config';

export const Root: React.FC = () => (
  <Composition id="Main" component={MapVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} />
);

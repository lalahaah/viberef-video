import { Sequence, useVideoConfig, useCurrentFrame, interpolate, Audio, staticFile } from 'remotion';
import { Scene1 } from './scenes/Scene1';
import { Scene2 } from './scenes/Scene2';
import { Scene3 } from './scenes/Scene3';
import { Scene4 } from './scenes/Scene4';
import { Scene5 } from './scenes/Scene5';

const FADE_DURATION = 9; // 0.3s at 30fps

const ProgressBar = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 40,
        left: '10%',
        width: '80%',
        height: 4,
        backgroundColor: 'rgba(245, 230, 66, 0.2)',
        borderRadius: 2,
        overflow: 'hidden',
        zIndex: 100,
      }}
    >
      <div
        style={{
          width: `${progress * 100}%`,
          height: '100%',
          backgroundColor: '#F5E642',
        }}
      />
    </div>
  );
};

const Transition = ({ children, duration }) => {
  const frame = useCurrentFrame();
  
  const opacity = interpolate(
    frame,
    [0, FADE_DURATION, duration - FADE_DURATION, duration],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div style={{ flex: 1, opacity, display: 'flex' }}>
      {children}
    </div>
  );
};

export const VibeRef = ({ lang = 'ko' }) => {
  const { durationInFrames, fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // Volume control: 0.3 base volume, fade out in the last 1 second (fps frames)
  const volume = interpolate(
    frame,
    [durationInFrames - fps, durationInFrames],
    [0.3, 0],
    { extrapolateLeft: 'clamp' }
  );

  return (
    <div style={{ flex: 1, backgroundColor: '#1A1A1F', fontFamily: 'sans-serif', fontWeight: 'bold' }}>
      <Audio
        src={staticFile('bgm.mp3')}
        volume={volume}
      />
      
      <Sequence from={0} durationInFrames={90 + FADE_DURATION}>
        <Transition duration={90 + FADE_DURATION}>
          <Scene1 lang={lang} />
        </Transition>
      </Sequence>
      
      <Sequence from={90} durationInFrames={150 + FADE_DURATION}>
        <Transition duration={150 + FADE_DURATION}>
          <Scene2 lang={lang} />
        </Transition>
      </Sequence>

      <Sequence from={240} durationInFrames={150 + FADE_DURATION}>
        <Transition duration={150 + FADE_DURATION}>
          <Scene3 lang={lang} />
        </Transition>
      </Sequence>

      <Sequence from={390} durationInFrames={360 + FADE_DURATION}>
        <Transition duration={360 + FADE_DURATION}>
          <Scene4 lang={lang} />
        </Transition>
      </Sequence>

      <Sequence from={750} durationInFrames={150}>
        <Transition duration={150}>
          <Scene5 lang={lang} />
        </Transition>
      </Sequence>

      <ProgressBar />
    </div>
  );
};

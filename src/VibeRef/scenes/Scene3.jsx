import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Scene3 = ({ lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 100 },
  });

  const textOpacity = interpolate(frame, [20, 40], [0, 1], { extrapolateRight: 'clamp' });
  const subtextOpacity = interpolate(frame, [40, 60], [0, 1], { extrapolateRight: 'clamp' });

  const content = {
    ko: "바이브코더의 디자인 고민, 끝.",
    en: "Design worries for vibe coders, done.",
  };

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: 200,
          height: 200,
          backgroundColor: '#F5E642',
          borderRadius: 40,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontSize: 120,
          color: '#1A1A1F',
          fontWeight: 900,
          transform: `scale(${logoScale})`,
          marginBottom: 40,
        }}
      >
        V
      </div>
      <div
        style={{
          fontSize: 80,
          color: '#F5E642',
          opacity: textOpacity,
          marginBottom: 20,
        }}
      >
        VibeRef
      </div>
      <div
        style={{
          fontSize: 40,
          color: '#E5E5E5',
          opacity: subtextOpacity,
          padding: '0 40px',
        }}
      >
        {content[lang]}
      </div>
    </div>
  );
};

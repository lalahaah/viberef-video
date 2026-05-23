import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Scene1 = ({ lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 12 },
  });

  const translateY = interpolate(entrance, [0, 1], [50, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  const content = {
    ko: (
      <>
        디자인 레퍼런스 찾느라<br />
        <span style={{ color: '#F5E642' }}>Dribbble, Pinterest</span><br />
        계속 찾아다니세요?
      </>
    ),
    en: (
      <>
        Tired of searching<br />
        <span style={{ color: '#F5E642' }}>Dribbble, Pinterest</span><br />
        for design references?
      </>
    ),
  };

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 40px',
        color: '#E5E5E5',
        fontSize: 60,
        lineHeight: 1.4,
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <div>{content[lang]}</div>
    </div>
  );
};

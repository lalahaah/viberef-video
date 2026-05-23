import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const ProblemCard = ({ text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12 },
  });

  const translateY = interpolate(entrance, [0, 1], [40, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        width: '100%',
        backgroundColor: '#222228',
        border: '1px solid #2A2A32',
        borderRadius: 20,
        padding: '30px 40px',
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        marginBottom: 30,
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <span style={{ fontSize: 40 }}>❌</span>
      <span style={{ fontSize: 40, color: '#E5E5E5' }}>{text}</span>
    </div>
  );
};

export const Scene2 = ({ lang }) => {
  const content = {
    ko: [
      "저장해도 나중에 못 찾음",
      "북마크는 이미 뒤죽박죽",
      "AI에 설명도 못하겠음",
    ],
    en: [
      "Can't find what you saved",
      "Bookmarks are a mess",
      "Can't explain it to AI",
    ],
  };

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 60px',
      }}
    >
      {content[lang].map((text, i) => (
        <ProblemCard key={i} text={text} delay={i * 50} />
      ))}
    </div>
  );
};

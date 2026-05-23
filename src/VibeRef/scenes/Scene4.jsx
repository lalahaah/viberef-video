import { Series, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const FeatureItem = ({ icon, text, lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 12 },
  });

  const translateY = interpolate(entrance, [0, 1], [60, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 60px',
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <div style={{ fontSize: 160, marginBottom: 60 }}>{icon}</div>
      <div
        style={{
          fontSize: 56,
          color: '#E5E5E5',
          lineHeight: 1.3,
          whiteSpace: 'pre-line',
        }}
      >
        {text[lang]}
      </div>
    </div>
  );
};

export const Scene4 = ({ lang }) => {
  const features = [
    {
      icon: "🖱️",
      text: {
        ko: "우클릭 한 번으로 저장\n어떤 이미지든 즉시",
        en: "Save with one right-click\nAny image, instantly",
      },
    },
    {
      icon: "🗂️",
      text: {
        ko: "컬렉션 + 태그로 분류\n나만의 디자인 라이브러리",
        en: "Organize with collections\nYour design library",
      },
    },
    {
      icon: "🌐",
      text: {
        ko: "어디서든 접근 가능\n웹 대시보드로 관리",
        en: "Access from anywhere\nManage on web dashboard",
      },
    },
  ];

  return (
    <Series>
      {features.map((f, i) => (
        <Series.Sequence key={i} durationInFrames={120}>
          <FeatureItem icon={f.icon} text={f.text} lang={lang} />
        </Series.Sequence>
      ))}
    </Series>
  );
};

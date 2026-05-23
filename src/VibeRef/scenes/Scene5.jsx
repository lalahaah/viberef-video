import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Scene5 = ({ lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 12 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [40, 0]);

  // Pulse animation for the button/URL
  const pulse = Math.sin(frame / 10) * 0.05 + 1;

  const content = {
    ko: (
      <>
        Chrome 웹 스토어에서<br />
        <span style={{ fontWeight: 900, textDecoration: 'underline' }}>VibeRef</span> 검색<br />
        지금 무료 설치
      </>
    ),
    en: (
      <>
        Search <span style={{ fontWeight: 900, textDecoration: 'underline' }}>VibeRef</span><br />
        on Chrome Web Store<br />
        Install for free
      </>
    ),
  };

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: '#F5E642',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 60px',
        color: '#1A1A1F',
        opacity,
      }}
    >
      <div
        style={{
          fontSize: 64,
          lineHeight: 1.3,
          marginBottom: 80,
          transform: `translateY(${translateY}px)`,
        }}
      >
        {content[lang]}
      </div>
      
      <div
        style={{
          backgroundColor: '#1A1A1F',
          color: '#F5E642',
          padding: '24px 60px',
          borderRadius: 100,
          fontSize: 40,
          transform: `scale(${pulse})`,
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        }}
      >
        viberef-wheat.vercel.app
      </div>
    </div>
  );
};

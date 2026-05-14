import React from 'react';

const features = [
  { icon: '🔌', title: '공식 API 연동',    desc: 'Riot, Steam, Blizzard 등 공식 API를 통해 검증된 실제 플레이 데이터를 분석합니다.', color: '#00e5ff' },
  { icon: '🧠', title: 'AI 딥러닝 분석(예정)',   desc: '100만+ 게임 데이터로 훈련된 AI가 플레이 패턴을 다차원으로 분석합니다.',           color: '#8c33ff' },
  { icon: '📊', title: '실시간 대시보드(예정)',  desc: '매 게임마다 유형 변화를 추적하고 성장 곡선을 시각화해서 보여줍니다.',             color: '#1aff99' },
  { icon: '🏆', title: '맞춤 성장 가이드(예정)', desc: '유형별 약점과 강점을 파악하고 랭크업에 최적화된 전략을 추천합니다.',              color: '#ffd91a' },
];

export default function Features() {
  return (
    <section style={{ padding: '96px 0' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 36, color: 'white', marginBottom: 16 }}>
            왜 GamerType인가요?
          </h2>
          <p style={{ color: 'var(--gray1)', fontSize: 16, maxWidth: 520, margin: '0 auto' }}>
            게임 API를 직접 연동해 실시간으로 가장 정확한 분석을 제공합니다.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 24,
        }}>
          {features.map((f, i) => (
            <div
              key={f.title}
              className="type-card"
              style={{
                borderRadius: 16, background: 'var(--card)',
                border: `1px solid ${f.color}28`, padding: 28,
                animation: 'fadeInUp 0.6s ease-out forwards',
                animationDelay: `${i * 0.1}s`, opacity: 0,
              }}
            >
              <div style={{
                width: 56, height: 56, borderRadius: 14,
                background: `${f.color}18`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24, marginBottom: 24,
              }}>
                {f.icon}
              </div>
              <h3 style={{
                fontFamily: 'Rajdhani', fontWeight: 700,
                color: 'white', fontSize: 17, marginBottom: 12,
              }}>
                {f.title}
              </h3>
              <p style={{ color: 'var(--gray1)', fontSize: 13, lineHeight: 1.7 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

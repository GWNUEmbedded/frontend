import React from 'react';

const types = [
  { icon: '⚔️', name: '공격형 돌격수',   desc: '빠른 판단과 과감한 플레이. 팀의 선봉장.', color: '#ff4066', tag: '공격',  pct: 82 },
  { icon: '🛡️', name: '전략적 지휘관',   desc: '냉철한 분석으로 팀을 이끄는 리더.',       color: '#00e5ff', tag: '전략',  pct: 74 },
  { icon: '🎯', name: '정밀 저격수',     desc: '극한의 집중력과 정확성의 소유자.',         color: '#ffd91a', tag: '정밀',  pct: 68 },
  { icon: '🌿', name: '협력형 서포터',   desc: '팀원을 살리고 승리를 설계한다.',           color: '#1aff99', tag: '서포트', pct: 88 },
  { icon: '🔮', name: '창의적 플레이어', desc: '예측불가 창의력으로 판을 바꾼다.',         color: '#8c33ff', tag: '창의',  pct: 61 },
  { icon: '⚡', name: '반응형 어댑터',   desc: '상황 변화에 가장 빠르게 적응한다.',        color: '#ff8c1a', tag: '적응',  pct: 77 },
];

function TypeCard({ type, index }) {
  return (
    <div
      className="type-card"
      style={{
        borderRadius: 16, background: 'var(--card)', overflow: 'hidden',
        border: `1.5px solid ${type.color}33`, cursor: 'pointer',
        animation: 'fadeInUp 0.6s ease-out forwards',
        animationDelay: `${0.1 + index * 0.08}s`,
        opacity: 0,
      }}
    >
      <div style={{ height: 4, background: type.color, width: '100%' }} />
      <div style={{ padding: 24 }}>
        {/* 아이콘 + 이름 */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 16 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: `${type.color}20`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, flexShrink: 0,
          }}>
            {type.icon}
          </div>
          <div>
            <h3 style={{
              fontFamily: 'Rajdhani', fontWeight: 700,
              color: 'white', fontSize: 16, marginBottom: 6,
            }}>
              {type.name}
            </h3>
            <span style={{
              padding: '2px 10px', borderRadius: 10, fontSize: 11, fontWeight: 600,
              background: `${type.color}20`, color: type.color,
            }}>
              {type.tag}
            </span>
          </div>
        </div>

        {/* 설명 */}
        <p style={{ color: 'var(--gray1)', fontSize: 13, lineHeight: 1.6, marginBottom: 24 }}>
          {type.desc}
        </p>

        {/* 분포 바 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ color: 'var(--gray2)', fontSize: 11 }}>플레이어 분포</span>
          <span style={{ color: type.color, fontSize: 11, fontWeight: 600 }}>{type.pct}%</span>
        </div>
        <div style={{ height: 5, borderRadius: 2, background: 'var(--border)' }}>
          <div
            className="stat-bar"
            style={{
              '--bar-width': `${type.pct}%`,
              height: '100%', borderRadius: 2,
              background: type.color, opacity: 0.7,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function GamerTypes() {
  return (
    <section style={{ padding: '96px 0', background: 'rgba(17,18,36,0.4)' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 36, color: 'white', marginBottom: 16 }}>
            6가지 게이머 유형
          </h2>
          <p style={{ color: 'var(--gray1)', fontSize: 16, maxWidth: 480, margin: '0 auto' }}>
            당신은 어떤 유형인가요? AI가 플레이 데이터로 정확히 분류해드립니다.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24,
        }}>
          {types.map((type, i) => (
            <TypeCard key={type.name} type={type} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

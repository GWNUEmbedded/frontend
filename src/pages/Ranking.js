import React from 'react';

const rankings = [
  { rank: 1,  name: 'Hide on bush', tag: 'KR1', type: '전략적 지휘관', icon: '🛡️', color: '#00e5ff', score: 9842, tier: 'Challenger' },
  { rank: 2,  name: 'T1 Faker',     tag: 'KR1', type: '창의적 플레이어', icon: '🔮', color: '#8c33ff', score: 9731, tier: 'Challenger' },
  { rank: 3,  name: 'Deft',         tag: 'KR1', type: '정밀 저격수',    icon: '🎯', color: '#ffd91a', score: 9628, tier: 'Challenger' },
  { rank: 4,  name: 'Keria',        tag: 'KR1', type: '협력형 서포터',  icon: '🌿', color: '#1aff99', score: 9514, tier: 'Grandmaster' },
  { rank: 5,  name: 'Zeus',         tag: 'KR1', type: '공격형 돌격수',  icon: '⚔️', color: '#ff4066', score: 9402, tier: 'Grandmaster' },
  { rank: 6,  name: 'Oner',         tag: 'KR1', type: '반응형 어댑터',  icon: '⚡', color: '#ff8c1a', score: 9388, tier: 'Grandmaster' },
  { rank: 7,  name: 'Gumayusi',     tag: 'KR1', type: '정밀 저격수',    icon: '🎯', color: '#ffd91a', score: 9271, tier: 'Grandmaster' },
  { rank: 8,  name: 'Chovy',        tag: 'KR1', type: '전략적 지휘관',  icon: '🛡️', color: '#00e5ff', score: 9164, tier: 'Grandmaster' },
  { rank: 9,  name: 'BeryL',        tag: 'KR1', type: '협력형 서포터',  icon: '🌿', color: '#1aff99', score: 9052, tier: 'Master' },
  { rank: 10, name: 'Ruler',        tag: 'KR1', type: '정밀 저격수',    icon: '🎯', color: '#ffd91a', score: 8943, tier: 'Master' },
];

const tierColors = { Challenger: '#ffd91a', Grandmaster: '#ff4066', Master: '#8c33ff' };

export default function Ranking() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '60px 24px' }}>
      <h1 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 40, color: 'white', marginBottom: 8, textAlign: 'center' }}>
        랭킹
      </h1>
      <p style={{ color: 'var(--gray1)', fontSize: 16, textAlign: 'center', marginBottom: 48 }}>
        분석 점수 기반 상위 게이머 랭킹
      </p>

      {/* TOP 3 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 1fr', gap: 16, marginBottom: 32, alignItems: 'flex-end' }}>
        {[rankings[1], rankings[0], rankings[2]].map((p, i) => {
          const isFirst = i === 1;
          return (
            <div key={p.rank} style={{
              background: 'var(--card)', borderRadius: 16,
              border: `2px solid ${isFirst ? p.color : 'var(--border)'}`,
              padding: '24px 20px', textAlign: 'center',
              boxShadow: isFirst ? `0 8px 32px ${p.color}30` : 'none',
            }}>
              <div style={{ fontSize: isFirst ? 40 : 32, marginBottom: 8 }}>
                {i === 0 ? '🥈' : i === 1 ? '🥇' : '🥉'}
              </div>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{p.icon}</div>
              <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, color: 'white', fontSize: isFirst ? 18 : 16, marginBottom: 4 }}>
                {p.name}
              </div>
              <div style={{ color: p.color, fontSize: 12, fontWeight: 600, marginBottom: 8 }}>{p.type}</div>
              <div style={{ color: tierColors[p.tier], fontSize: 12, fontWeight: 700 }}>{p.tier}</div>
              <div style={{ color: 'var(--cyan)', fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 20, marginTop: 8 }}>
                {p.score.toLocaleString()}
              </div>
            </div>
          );
        })}
      </div>

      {/* 4위 이하 */}
      <div style={{ background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border)', overflow: 'hidden' }}>
        {/* 헤더 */}
        <div style={{
          display: 'grid', gridTemplateColumns: '60px 1fr 160px 120px 100px',
          padding: '14px 24px', borderBottom: '1px solid var(--border)',
          color: 'var(--gray2)', fontSize: 12, fontWeight: 600,
        }}>
          <span>순위</span><span>소환사</span><span>게이머 유형</span><span>티어</span><span style={{ textAlign: 'right' }}>점수</span>
        </div>
        {rankings.slice(3).map((p) => (
          <div key={p.rank} style={{
            display: 'grid', gridTemplateColumns: '60px 1fr 160px 120px 100px',
            padding: '16px 24px', borderBottom: '1px solid rgba(46,51,89,0.5)',
            alignItems: 'center', transition: 'background 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, color: 'var(--gray2)', fontSize: 18 }}>
              {p.rank}
            </span>
            <div>
              <div style={{ color: 'white', fontWeight: 600, fontSize: 14 }}>{p.name}</div>
              <div style={{ color: 'var(--gray2)', fontSize: 12 }}>#{p.tag}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 16 }}>{p.icon}</span>
              <span style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>{p.type}</span>
            </div>
            <span style={{ color: tierColors[p.tier], fontSize: 13, fontWeight: 600 }}>{p.tier}</span>
            <span style={{ color: 'var(--cyan)', fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 16, textAlign: 'right' }}>
              {p.score.toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      <p style={{ color: 'var(--gray2)', fontSize: 12, textAlign: 'center', marginTop: 20 }}>
        * 랭킹은 데모 데이터입니다. 실제 서비스에서는 실시간 데이터가 반영됩니다.
      </p>
    </div>
  );
}

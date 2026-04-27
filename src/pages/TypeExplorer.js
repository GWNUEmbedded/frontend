import React, { useState } from 'react';

const types = [
  { icon: '⚔️', name: '공격형 돌격수',   desc: '빠른 판단과 과감한 플레이. 팀의 선봉장.', color: '#ff4066', tag: '공격',  pct: 82,
    detail: '적극적인 교전을 즐기며 선제공격을 통해 팀에 이득을 가져다주는 유형입니다. 높은 킬 관여율과 과감한 포지션이 특징이에요.',
    strengths: ['높은 개인기', '결정적 순간의 킬', '빠른 판단력'],
    weakness: ['과도한 교전으로 인한 데스', '팀플레이 부족'],
    champions: ['제드', '야스오', '르블랑', '카이사'],
  },
  { icon: '🛡️', name: '전략적 지휘관',   desc: '냉철한 분석으로 팀을 이끄는 리더.', color: '#00e5ff', tag: '전략',  pct: 74,
    detail: '게임의 흐름을 읽고 팀원들을 올바른 방향으로 이끄는 유형입니다. 높은 비전 스코어와 콜링 능력이 특징이에요.',
    strengths: ['뛰어난 맵 리딩', '팀 합류 타이밍', '오브젝트 관리'],
    weakness: ['개인 캐리력 부족', '느린 반응속도'],
    champions: ['말파이트', '오리아나', '갱플랭크', '아지르'],
  },
  { icon: '🎯', name: '정밀 저격수',     desc: '극한의 집중력과 정확성의 소유자.', color: '#ffd91a', tag: '정밀',  pct: 68,
    detail: '정확한 스킬샷과 포지셔닝으로 안전한 위치에서 최대 딜을 넣는 유형입니다. 높은 CS와 낮은 데스가 특징이에요.',
    strengths: ['뛰어난 스킬샷 정확도', '안전한 포지션', '높은 CS'],
    weakness: ['낮은 기동성', '팀파이트 기여도 편차'],
    champions: ['진', '케이틀린', '제라스', '벨코즈'],
  },
  { icon: '🌿', name: '협력형 서포터',   desc: '팀원을 살리고 승리를 설계한다.', color: '#1aff99', tag: '서포트', pct: 88,
    detail: '팀원을 보호하고 지원하며 팀의 승리를 위해 헌신하는 유형입니다. 높은 어시스트와 힐/쉴드량이 특징이에요.',
    strengths: ['팀원 보호', '높은 어시스트', '비전 장악'],
    weakness: ['낮은 개인 캐리력', '상대 캐리 처리 어려움'],
    champions: ['렐', '나미', '소라카', '룰루'],
  },
  { icon: '🔮', name: '창의적 플레이어', desc: '예측불가 창의력으로 판을 바꾼다.', color: '#8c33ff', tag: '창의',  pct: 61,
    detail: '기존의 틀을 벗어난 창의적인 플레이로 상대를 혼란에 빠뜨리는 유형입니다. 다양한 챔피언 풀이 특징이에요.',
    strengths: ['예측불가 플레이', '다양한 전략', '순간적인 판단'],
    weakness: ['불안정한 경기력', '높은 리스크'],
    champions: ['피즈', '카사딘', '샤코', '이블린'],
  },
  { icon: '⚡', name: '반응형 어댑터',   desc: '상황 변화에 가장 빠르게 적응한다.', color: '#ff8c1a', tag: '적응',  pct: 77,
    detail: '게임 상황에 따라 빠르게 전략을 바꾸며 적응하는 유형입니다. 메타 챔피언을 빠르게 습득하는 것이 특징이에요.',
    strengths: ['빠른 메타 적응', '상황별 유연한 플레이', '균형 잡힌 스탯'],
    weakness: ['특출난 강점 부재', '전문성 부족'],
    champions: ['이즈리얼', '아펠리오스', '루시안', '빅토르'],
  },
];

export default function TypeExplorer() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
      <h1 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 40, color: 'white', marginBottom: 8, textAlign: 'center' }}>
        유형 탐색
      </h1>
      <p style={{ color: 'var(--gray1)', fontSize: 16, textAlign: 'center', marginBottom: 48 }}>
        6가지 게이머 유형을 탐색하고 나만의 플레이 스타일을 발견하세요
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 40 }}>
        {types.map((type) => (
          <div
            key={type.name}
            onClick={() => setSelected(selected?.name === type.name ? null : type)}
            style={{
              borderRadius: 16, background: 'var(--card)', overflow: 'hidden',
              border: `1.5px solid ${selected?.name === type.name ? type.color : type.color + '33'}`,
              cursor: 'pointer', transition: 'all 0.25s',
              transform: selected?.name === type.name ? 'translateY(-4px)' : 'none',
              boxShadow: selected?.name === type.name ? `0 8px 32px ${type.color}30` : 'none',
            }}
          >
            <div style={{ height: 4, background: type.color }} />
            <div style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: `${type.color}20`, fontSize: 22,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {type.icon}
                </div>
                <div>
                  <h3 style={{ fontFamily: 'Rajdhani', fontWeight: 700, color: 'white', fontSize: 16, marginBottom: 4 }}>
                    {type.name}
                  </h3>
                  <span style={{ padding: '2px 8px', borderRadius: 8, fontSize: 11, fontWeight: 600, background: `${type.color}20`, color: type.color }}>
                    {type.tag}
                  </span>
                </div>
              </div>
              <p style={{ color: 'var(--gray1)', fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>
                {type.desc}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--gray2)', fontSize: 12 }}>플레이어 분포</span>
                <span style={{ color: type.color, fontSize: 12, fontWeight: 700 }}>{type.pct}%</span>
              </div>
              <div style={{ height: 4, borderRadius: 2, background: 'var(--border)', marginTop: 6 }}>
                <div style={{ height: '100%', borderRadius: 2, background: type.color, opacity: 0.7, width: `${type.pct}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 상세 정보 */}
      {selected && (
        <div style={{
          background: 'var(--card)', borderRadius: 20,
          border: `2px solid ${selected.color}`,
          overflow: 'hidden', animation: 'fadeInUp 0.3s ease-out',
        }}>
          <div style={{ height: 6, background: selected.color }} />
          <div style={{ padding: 40 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
              <span style={{ fontSize: 48 }}>{selected.icon}</span>
              <div>
                <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 32, color: 'white', marginBottom: 8 }}>
                  {selected.name}
                </h2>
                <p style={{ color: 'var(--gray1)', fontSize: 15 }}>{selected.detail}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
              <div style={{ background: 'rgba(26,255,153,0.08)', border: '1px solid rgba(26,255,153,0.2)', borderRadius: 12, padding: 20 }}>
                <h4 style={{ color: '#1aff99', fontSize: 14, fontWeight: 700, marginBottom: 12 }}>✅ 강점</h4>
                {selected.strengths.map(s => (
                  <div key={s} style={{ color: 'var(--gray1)', fontSize: 13, marginBottom: 6 }}>• {s}</div>
                ))}
              </div>
              <div style={{ background: 'rgba(255,64,102,0.08)', border: '1px solid rgba(255,64,102,0.2)', borderRadius: 12, padding: 20 }}>
                <h4 style={{ color: '#ff4066', fontSize: 14, fontWeight: 700, marginBottom: 12 }}>⚠️ 약점</h4>
                {selected.weakness.map(w => (
                  <div key={w} style={{ color: 'var(--gray1)', fontSize: 13, marginBottom: 6 }}>• {w}</div>
                ))}
              </div>
              <div style={{ background: `${selected.color}10`, border: `1px solid ${selected.color}30`, borderRadius: 12, padding: 20 }}>
                <h4 style={{ color: selected.color, fontSize: 14, fontWeight: 700, marginBottom: 12 }}>🏆 추천 챔피언</h4>
                {selected.champions.map(c => (
                  <div key={c} style={{ color: 'var(--gray1)', fontSize: 13, marginBottom: 6 }}>• {c}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

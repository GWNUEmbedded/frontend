import React, { useState } from 'react';

// ══════════════════════════════════════
// 23가지 유형 데이터
// ══════════════════════════════════════
const SINGLE_TYPES = {
  TOP: {
    color: '#5b8cff',
    label: '🛡️  TOP 라인',
    types: [
      { icon: '🛡️', name: '철벽 수호자',    desc: '팀을 위해 몸을 던지는 희생형', badge: '탱커형',  code: 'TOP_TANK' },
      { icon: '⚔️', name: '고독한 싸움꾼',   desc: '1대1 압도적 라인전 특화',      badge: '결투형',  code: 'TOP_DUELIST' },
      { icon: '🪓', name: '분열자(애매함)',   desc: '스플릿 푸쉬로 사이드 장악',    badge: '분열형',  code: 'TOP_SPLIT' },
    ],
  },
  JG: {
    color: '#1aff99',
    label: '🌿  JUNGLE',
    types: [
      { icon: '🐆', name: '갱킹 사냥꾼',    desc: '갱킹으로 라인 터뜨리는 공격형', badge: '공격형',  code: 'JG_GANKER' },
      { icon: '🏆', name: '마에스트로',     desc: '드래곤/바론 중심 전략형',        badge: '전략형',  code: 'JG_OBJ' },
      { icon: '🌾', name: '농부',           desc: 'CS 극대화 후반 캐리형',          badge: '파밍형',  code: 'JG_FARMER' },
    ],
  },
  MID: {
    color: '#8c33ff',
    label: '✨  MID 라인',
    types: [
      { icon: '🗺️', name: '유랑자',         desc: '로밍으로 사이드 라인 설계',      badge: '전략형',   code: 'MID_ROAMER' },
      { icon: '🗡️', name: '암살자 본능',    desc: '적 캐리를 찾아 순삭하는 형',     badge: '암살형',   code: 'MID_ASSASSIN' },
      { icon: '🔮', name: '포킹 전문가',    desc: '스킬샷으로 팀파이트 주도',        badge: '원거리형', code: 'MID_MAGE' },
    ],
  },
  BOT: {
    color: '#ffd91a',
    label: '🏹  BOT 라인',
    types: [
      { icon: '🎯', name: '안전 주의자',    desc: '안전한 포지션에서 캐리',          badge: '정밀형',  code: 'BOT_SNIPER' },
      { icon: '⚡', name: '하이퍼 캐리',    desc: '후반 스케일로 게임 뒤집기',       badge: '후반형',  code: 'BOT_HYPER' },
      { icon: '🥊', name: '파이터',         desc: '초반 교전 유도 공격형 원딜',      badge: '공격형',  code: 'BOT_FIGHTER' },
    ],
  },
  SUP: {
    color: '#00e5ff',
    label: '💚  SUPPORT',
    types: [
      { icon: '💊', name: '수호천사',       desc: '힐/쉴드로 팀원을 살리는 형',      badge: '보호형',   code: 'SUP_HEALER' },
      { icon: '💥', name: '파괴공작원',     desc: '팀파이트를 시작하는 이니시형',    badge: '이니시형', code: 'SUP_ENGAGE' },
      { icon: '👁️', name: '시아 수집가',   desc: '비전 장악으로 팀의 눈이 되는 형', badge: '전략형',   code: 'SUP_VISION' },
    ],
  },
};

const DUAL_TYPES = [
  { icon: '🗺️', name: '정글 개척자',    desc: '탑/정글 넘나들며 사이드 주도권 장악', badge: 'TOP+JG',  code: 'DUAL_TOP_JG',  color: '#ff8c1a' },
  { icon: '⚡',  name: '미드 정글 듀오', desc: '미드/정글로 게임 흐름 주도',           badge: 'MID+JG',  code: 'DUAL_MID_JG',  color: '#ff8c1a' },
  { icon: '🎯', name: '봇 라인 장인',   desc: '원딜+서포터 모두 숙달한 봇 전문가',   badge: 'BOT+SUP', code: 'DUAL_BOT_SUP', color: '#ff8c1a' },
  { icon: '🔥', name: '솔로 라이너',    desc: '솔로 라인 특화 1대1 강자',             badge: 'TOP+MID', code: 'DUAL_TOP_MID', color: '#ff8c1a' },
  { icon: '🔮', name: '유틸 마법사',    desc: '지원형 미드/서포터 넘나드는 유형',     badge: 'MID+SUP', code: 'DUAL_MID_SUP', color: '#ff8c1a' },
];

const MULTI_TYPES = [
  { icon: '🌟', name: '올라운더',    desc: '어떤 라인이든 소화하는 진정한 멀티플레이어', badge: '3라인+',    code: 'MULTI_FLEX',         color: '#ff4066' },
  { icon: '💥', name: '캐리 플렉서', desc: '어디서든 캐리하는 압도적 실력자',           badge: '3라인+킬',  code: 'MULTI_CARRY_FLEX',   color: '#ff4066' },
  { icon: '💚', name: '팀 플렉서',   desc: '어디서든 팀원을 위해 헌신하는 유형',       badge: '3라인+팀플', code: 'MULTI_SUPPORT_FLEX', color: '#ff4066' },
];

// ══════════════════════════════════════
// 유형 카드 컴포넌트
// ══════════════════════════════════════
function TypeCard({ type, color, size = 'normal', onClick, selected }) {
  const w = size === 'wide' ? '100%' : size === 'small' ? '100%' : '100%';

  return (
    <div
      onClick={() => onClick && onClick(type)}
      style={{
        borderRadius: 14, background: 'var(--card)', overflow: 'hidden',
        border: `1.5px solid ${selected ? color : color + '33'}`,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.2s',
        transform: selected ? 'translateY(-3px)' : 'none',
        boxShadow: selected ? `0 6px 24px ${color}30` : 'none',
        width: w,
      }}
    >
      {/* 상단 컬러 바 */}
      <div style={{ height: 4, background: color }} />

      <div style={{ padding: '16px 16px 14px' }}>
        {/* 아이콘 + 배지 + 이름 */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 10, fontSize: 18,
            background: `${color}20`, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {type.icon}
          </div>
          <div>
            <div style={{
              display: 'inline-block', padding: '2px 8px', borderRadius: 6,
              background: `${color}20`, color, fontSize: 10, fontWeight: 600, marginBottom: 4,
            }}>
              {type.badge}
            </div>
            <div style={{ color: 'var(--white)', fontSize: 13, fontWeight: 700, lineHeight: 1.3 }}>
              {type.name}
            </div>
          </div>
        </div>

        {/* 설명 */}
        <p style={{ color: 'var(--gray1)', fontSize: 11, lineHeight: 1.6, margin: 0 }}>
          {type.desc}
        </p>
      </div>
    </div>
  );
}

// ══════════════════════════════════════
// 섹션 타이틀 컴포넌트
// ══════════════════════════════════════
function SectionTitle({ title, subtitle, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
      <div style={{ width: 4, height: 22, background: color, borderRadius: 2 }} />
      <div>
        <div style={{ color: 'var(--white)', fontSize: 16, fontWeight: 700 }}>{title}</div>
        {subtitle && <div style={{ color: 'var(--gray2)', fontSize: 12, marginTop: 2 }}>{subtitle}</div>}
      </div>
    </div>
  );
}

// ══════════════════════════════════════
// 라인 배지 컴포넌트
// ══════════════════════════════════════
function LaneBadge({ label, color }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '5px 14px', borderRadius: 8,
      background: `${color}18`,
      border: `1px solid ${color}`,
      color, fontSize: 12, fontWeight: 700,
      marginBottom: 14,
    }}>
      {label}
    </div>
  );
}

// ══════════════════════════════════════
// 메인 GamerTypes 컴포넌트
// ══════════════════════════════════════
export default function GamerTypes() {
  const [selected, setSelected] = useState(null);

  const handleSelect = (type) => {
    setSelected(selected?.code === type.code ? null : type);
  };

  return (
    <section style={{ padding: '80px 0', background: 'rgba(17,18,36,0.4)' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 60px' }}>

        {/* 헤더 */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{
            fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 36,
            color: 'white', marginBottom: 12,
          }}>
            게이머 유형 분류 시스템
          </h2>
          <p style={{ color: 'var(--gray1)', fontSize: 16, maxWidth: 600, margin: '0 auto' }}>
            라인별 플레이 비율 분석을 통해 23가지 유형 중<br />
            당신에게 맞는 유형을 찾아드립니다
          </p>
        </div>

        {/* ── 단일 유형 ── */}
        <SectionTitle
          title="단일 유형 (15개)"
          subtitle="한 라인에서 70% 이상 플레이 — 라인 전문가"
          color="white"
        />

        {Object.entries(SINGLE_TYPES).map(([laneKey, lane]) => (
          <div key={laneKey} style={{ marginBottom: 32 }}>
            <LaneBadge label={lane.label} color={lane.color} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {lane.types.map((type) => (
                <TypeCard
                  key={type.code}
                  type={type}
                  color={lane.color}
                  onClick={handleSelect}
                  selected={selected?.code === type.code}
                />
              ))}
            </div>
          </div>
        ))}

        {/* 구분선 */}
        <div style={{ height: 1, background: 'var(--border)', margin: '40px 0' }} />

        {/* ── 듀얼 유형 ── */}
        <SectionTitle
          title="듀얼 유형 (5개)"
          subtitle="상위 2개 라인 합이 70% 이상 — 2개 라인 혼합 플레이어"
          color="#ff8c1a"
        />
        <LaneBadge label="⚡  듀얼 라인" color="#ff8c1a" />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 14, marginBottom: 40,
        }}>
          {DUAL_TYPES.map((type) => (
            <TypeCard
              key={type.code}
              type={type}
              color={type.color}
              onClick={handleSelect}
              selected={selected?.code === type.code}
            />
          ))}
        </div>

        {/* 구분선 */}
        <div style={{ height: 1, background: 'var(--border)', margin: '40px 0 32px' }} />

        {/* ── 멀티 유형 ── */}
        <SectionTitle
          title="멀티 유형 (3개)"
          subtitle="상위 3개 라인 각 20% 이상 — 멀티 포지션 플레이어"
          color="#ff4066"
        />
        <LaneBadge label="🌟  멀티 라인" color="#ff4066" />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16, marginBottom: 40,
        }}>
          {MULTI_TYPES.map((type) => (
            <TypeCard
              key={type.code}
              type={type}
              color={type.color}
              onClick={handleSelect}
              selected={selected?.code === type.code}
            />
          ))}
        </div>

        {/* ── 선택된 유형 상세 ── */}
        {selected && (
          <div style={{
            background: 'var(--card)', borderRadius: 20,
            border: `2px solid ${selected.color || '#00e5ff'}`,
            overflow: 'hidden', marginTop: 20,
            animation: 'fadeInUp 0.3s ease-out',
          }}>
            <div style={{ height: 5, background: selected.color || '#00e5ff' }} />
            <div style={{ padding: '32px 40px', display: 'flex', alignItems: 'center', gap: 24 }}>
              <div style={{
                width: 64, height: 64, borderRadius: 16, fontSize: 32,
                background: `${selected.color || '#00e5ff'}20`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {selected.icon}
              </div>
              <div>
                <div style={{
                  display: 'inline-block', padding: '3px 10px', borderRadius: 8,
                  background: `${selected.color || '#00e5ff'}20`,
                  color: selected.color || '#00e5ff',
                  fontSize: 12, fontWeight: 600, marginBottom: 8,
                }}>
                  {selected.badge}
                </div>
                <h3 style={{
                  fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 28,
                  color: 'white', marginBottom: 8,
                }}>
                  {selected.name}
                </h3>
                <p style={{ color: 'var(--gray1)', fontSize: 15, margin: 0 }}>
                  {selected.desc}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                style={{
                  marginLeft: 'auto', background: 'none', border: 'none',
                  color: 'var(--gray2)', fontSize: 20, cursor: 'pointer', padding: 8,
                }}
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* 범례 */}
        <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--border)' }}>
          <div style={{ color: 'var(--gray2)', fontSize: 12, marginBottom: 12 }}>유형 분류 기준</div>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[
              { color: '#5b8cff', label: 'TOP 라인' },
              { color: '#1aff99', label: 'JUNGLE' },
              { color: '#8c33ff', label: 'MID 라인' },
              { color: '#ffd91a', label: 'BOT 라인' },
              { color: '#00e5ff', label: 'SUPPORT' },
              { color: '#ff8c1a', label: '듀얼 유형' },
              { color: '#ff4066', label: '멀티 유형' },
            ].map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: l.color }} />
                <span style={{ color: 'var(--gray1)', fontSize: 12 }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

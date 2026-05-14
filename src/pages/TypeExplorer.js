import React, { useState } from 'react';

// ══════════════════════════════════════
// 23가지 유형 전체 데이터
// ══════════════════════════════════════
const ALL_TYPES = [
  // ── TOP 라인 ──
  {
    code: 'TOP_TANK', icon: '🛡️', name: '철벽 수호자', badge: '탱커형',
    lane: 'TOP', category: 'single', color: '#5b8cff',
    desc: '팀을 위해 몸을 던지는 희생형 플레이어.',
    detail: '상대의 공격을 대신 받아내며 팀원을 보호하는 유형입니다. 높은 피해 흡수량과 CC 기여가 특징이에요.',
    strengths: ['높은 생존력', '팀 보호 능력', 'CC 기여'],
    weakness: ['개인 캐리력 부족', '낮은 딜량'],
    champions: ['말파이트', '오른', '가렌', '문도 박사'],
  },
  {
    code: 'TOP_DUELIST', icon: '⚔️', name: '고독한 싸움꾼', badge: '결투형',
    lane: 'TOP', category: 'single', color: '#5b8cff',
    desc: '솔로킬을 즐기고 1대1에서 압도적인 라인전 특화형.',
    detail: '1대1 교전에서 압도적인 실력을 보이며 솔로킬로 라인 우위를 점하는 유형입니다.',
    strengths: ['강력한 1대1', '솔로킬 능력', '라인전 지배'],
    weakness: ['팀파이트 기여 편차', '로밍 부족'],
    champions: ['다리우스', '피오라', '제이스', '케인'],
  },
  {
    code: 'TOP_SPLIT', icon: '🪓', name: '분열자(애매함)', badge: '분열형',
    lane: 'TOP', category: 'single', color: '#5b8cff',
    desc: '스플릿 푸쉬로 사이드를 장악하며 압박을 가하는 유형.',
    detail: '사이드 라인에서 끊임없이 압박을 가하며 상대 팀을 분열시키는 전략형 플레이어입니다.',
    strengths: ['사이드 압박', '1vs1 능력', '타워 파괴'],
    weakness: ['팀파이트 참여 어려움', '협동 플레이 부족'],
    champions: ['트린다미어', '요릭', '나서스', '쉔'],
  },

  // ── JUNGLE ──
  {
    code: 'JG_GANKER', icon: '🐆', name: '갱킹 사냥꾼', badge: '공격형',
    lane: 'JG', category: 'single', color: '#1aff99',
    desc: '끊임없는 갱킹으로 라인을 터뜨리는 공격형 정글러.',
    detail: '맵 전체를 돌아다니며 갱킹으로 라인에 킬을 만들어 주는 공격적인 정글러입니다.',
    strengths: ['높은 킬 관여율', '라인 영향력', '빠른 갱킹'],
    weakness: ['오브젝트 관리 소홀', 'CS 부족'],
    champions: ['엘리스', '에코', '렉사이', '카직스'],
  },
  {
    code: 'JG_OBJ', icon: '🏆', name: '마에스트로', badge: '전략형',
    lane: 'JG', category: 'single', color: '#1aff99',
    desc: '드래곤/바론 등 오브젝트를 중심으로 판을 짜는 전략형.',
    detail: '오브젝트 타이밍을 정확히 읽고 팀을 이끌어 게임을 설계하는 전략적인 정글러입니다.',
    strengths: ['오브젝트 관리', '게임 흐름 파악', '팀 리딩'],
    weakness: ['갱킹 빈도 낮음', '개인 교전 약함'],
    champions: ['그레이브즈', '킨드레드', '비 베이', '헤카림'],
  },
  {
    code: 'JG_FARMER', icon: '🌾', name: '농부', badge: '파밍형',
    lane: 'JG', category: 'single', color: '#1aff99',
    desc: 'CS를 극대화하고 후반 캐리를 노리는 파밍형 정글러.',
    detail: '정글 CS를 극대화하여 아이템을 빠르게 갖추고 후반 캐리를 노리는 성장형 정글러입니다.',
    strengths: ['빠른 아이템 완성', '후반 강함', '높은 CS'],
    weakness: ['초반 갱킹 부재', '라인 영향력 낮음'],
    champions: ['마스터 이', '샤코', '이블린', '케인'],
  },

  // ── MID 라인 ──
  {
    code: 'MID_ROAMER', icon: '🗺️', name: '유랑자', badge: '전략형',
    lane: 'MID', category: 'single', color: '#8c33ff',
    desc: '미드에서 로밍으로 사이드 라인을 설계하는 전략가.',
    detail: '미드 라인을 기반으로 사이드 라인에 로밍을 다니며 게임 전체를 설계하는 전략가입니다.',
    strengths: ['높은 로밍 빈도', '사이드 라인 영향력', '어시스트'],
    weakness: ['미드 CS 손해', '1대1 약함'],
    champions: ['갈리오', '탈리야', '가렌', '판테온'],
  },
  {
    code: 'MID_ASSASSIN', icon: '🗡️', name: '암살자 본능', badge: '암살형',
    lane: 'MID', category: 'single', color: '#8c33ff',
    desc: '적 캐리를 찾아 순삭하는 공격적 캐리형.',
    detail: '상대 캐리를 순간적으로 제거하는 암살 플레이를 즐기는 공격적인 미드 라이너입니다.',
    strengths: ['고폭발 딜', '캐리 암살', '빠른 처치'],
    weakness: ['팀파이트 진입 어려움', '높은 리스크'],
    champions: ['제드', '르블랑', '피즈', '카사딘'],
  },
  {
    code: 'MID_MAGE', icon: '🔮', name: '포킹 전문가', badge: '원거리형',
    lane: 'MID', category: 'single', color: '#8c33ff',
    desc: '안전한 포지션에서 스킬샷으로 팀파이트를 주도하는 유형.',
    detail: '원거리에서 정확한 스킬샷으로 상대를 견제하며 팀파이트를 주도하는 미드 라이너입니다.',
    strengths: ['안전한 포지션', '강력한 스킬샷', '팀파이트 기여'],
    weakness: ['CC에 취약', '근접전 약함'],
    champions: ['오리아나', '시라즈', '벨코즈', '룰루'],
  },

  // ── BOT 라인 ──
  {
    code: 'BOT_SNIPER', icon: '🎯', name: '안전 주의자', badge: '정밀형',
    lane: 'BOT', category: 'single', color: '#ffd91a',
    desc: '정확한 포지셔닝과 딜링으로 안전하게 캐리하는 유형.',
    detail: '안전한 위치를 유지하며 꾸준한 딜링으로 팀을 캐리하는 원딜입니다.',
    strengths: ['안전한 포지셔닝', '꾸준한 딜링', '높은 CS'],
    weakness: ['낮은 기동성', '이니시 불가'],
    champions: ['케이틀린', '진', '시비르', '애쉬'],
  },
  {
    code: 'BOT_HYPER', icon: '⚡', name: '하이퍼 캐리', badge: '후반형',
    lane: 'BOT', category: 'single', color: '#ffd91a',
    desc: '후반 스케일을 극대화해 게임을 뒤집는 유형.',
    detail: '아이템이 갖춰지는 후반에 폭발적인 데미지로 혼자 게임을 뒤집는 원딜입니다.',
    strengths: ['후반 극강 캐리력', '높은 딜량', '게임 역전'],
    weakness: ['초반 약함', '아이템 의존도 높음'],
    champions: ['트위치', '바루스', '코그모', '아펠리오스'],
  },
  {
    code: 'BOT_FIGHTER', icon: '🥊', name: '파이터', badge: '공격형',
    lane: 'BOT', category: 'single', color: '#ffd91a',
    desc: '초반부터 적극적으로 교전을 유도하는 공격형 원딜.',
    detail: '초반부터 적극적인 교전을 통해 라인전에서 압도적인 우위를 점하는 원딜입니다.',
    strengths: ['강한 초반 교전', '라인 주도권', '높은 킬 관여'],
    weakness: ['후반 스케일 부족', '포지션 위험'],
    champions: ['드레이븐', '루시안', '칼리스타', '미스 포츈'],
  },

  // ── SUPPORT ──
  {
    code: 'SUP_HEALER', icon: '💊', name: '수호천사', badge: '보호형',
    lane: 'SUP', category: 'single', color: '#00e5ff',
    desc: '힐/쉴드로 팀원을 끝까지 살리는 보호형.',
    detail: '팀원을 힐과 쉴드로 보호하며 죽지 않게 지켜주는 보호형 서포터입니다.',
    strengths: ['강력한 보호', '팀 생존력 향상', '후반 강함'],
    weakness: ['이니시 불가', '적 캐리 처리 어려움'],
    champions: ['소라카', '나미', '룰루', '유미'],
  },
  {
    code: 'SUP_ENGAGE', icon: '💥', name: '파괴공작원', badge: '이니시형',
    lane: 'SUP', category: 'single', color: '#00e5ff',
    desc: '팀파이트를 시작하는 과감한 이니시형.',
    detail: '과감하게 뛰어들어 팀파이트의 시작을 알리는 이니시에이터형 서포터입니다.',
    strengths: ['강력한 이니시', 'CC 기여', '팀파이트 주도'],
    weakness: ['보호 능력 부족', '실패 시 큰 손해'],
    champions: ['레오나', '알리스타', '렐', '노틸러스'],
  },
  {
    code: 'SUP_VISION', icon: '👁️', name: '시아 수집가', badge: '전략형',
    lane: 'SUP', category: 'single', color: '#00e5ff',
    desc: '비전 장악으로 팀의 눈이 되어주는 전략형.',
    detail: '와드 배치와 비전 관리로 팀에 정보를 제공하는 전략적인 서포터입니다.',
    strengths: ['뛰어난 비전 관리', '맵 정보 제공', '팀 안전 확보'],
    weakness: ['직접 교전 약함', '이니시 불가'],
    champions: ['제라스', '럭스', '벨코즈', '아리'],
  },

  // ── 듀얼 유형 ──
  {
    code: 'DUAL_TOP_JG', icon: '🗺️', name: '정글 개척자', badge: 'TOP+JG',
    lane: 'TOP+JG', category: 'dual', color: '#ff8c1a',
    desc: '탑과 정글을 넘나들며 사이드 주도권을 장악하는 유형.',
    detail: '탑 라인과 정글을 모두 소화하며 사이드에서 주도권을 잡는 플레이어입니다.',
    strengths: ['사이드 라인 장악', '다양한 픽 가능', '유연한 운영'],
    weakness: ['전문성 부족', '특정 상황 대처 어려움'],
    champions: ['헤카림', '비 베이', '쉔', '카직스'],
  },
  {
    code: 'DUAL_MID_JG', icon: '⚡', name: '미드 정글 듀오', badge: 'MID+JG',
    lane: 'MID+JG', category: 'dual', color: '#ff8c1a',
    desc: '미드와 정글을 오가며 게임 흐름을 주도하는 유형.',
    detail: '미드 라인과 정글 모두에서 뛰어난 실력을 발휘하며 게임의 흐름을 주도합니다.',
    strengths: ['게임 영향력 높음', '다양한 전략', '맵 장악'],
    weakness: ['라인 CS 손해 가능', '역할 혼동'],
    champions: ['탈리야', '에코', '카사딘', '엘리스'],
  },
  {
    code: 'DUAL_BOT_SUP', icon: '🎯', name: '봇 라인 장인', badge: 'BOT+SUP',
    lane: 'BOT+SUP', category: 'dual', color: '#ff8c1a',
    desc: '원딜과 서포터를 모두 숙달한 봇 전문가.',
    detail: '원딜과 서포터 모두 높은 이해도를 가진 봇 라인의 전문가입니다.',
    strengths: ['봇 라인 이해도', '유연한 역할', '파트너 호흡'],
    weakness: ['다른 라인 경험 부족'],
    champions: ['케이틀린/룰루', '루시안/나미', '드레이븐/레오나'],
  },
  {
    code: 'DUAL_TOP_MID', icon: '🔥', name: '솔로 라이너', badge: 'TOP+MID',
    lane: 'TOP+MID', category: 'dual', color: '#ff8c1a',
    desc: '솔로 라인에 특화된 1대1 강자.',
    detail: '탑과 미드 솔로 라인을 모두 잘 다루는 개인 기량이 뛰어난 플레이어입니다.',
    strengths: ['강한 라인전', '1대1 능력', '다양한 챔피언 풀'],
    weakness: ['팀 플레이 의존도 낮음', '봇/정글 이해 부족'],
    champions: ['어쌔신 챔피언', '파이터 챔피언'],
  },
  {
    code: 'DUAL_MID_SUP', icon: '🔮', name: '유틸 마법사', badge: 'MID+SUP',
    lane: 'MID+SUP', category: 'dual', color: '#ff8c1a',
    desc: '지원형 미드와 서포터를 넘나드는 유틸형.',
    detail: '팀을 지원하는 유틸리티 챔피언을 미드와 서포터에서 모두 능숙하게 다루는 유형입니다.',
    strengths: ['유틸리티 높음', '팀 지원', '다양한 포지션'],
    weakness: ['캐리력 부족', '딜량 낮음'],
    champions: ['룰루', '럭스', '유미', '오리아나'],
  },

  // ── 멀티 유형 ──
  {
    code: 'MULTI_FLEX', icon: '🌟', name: '올라운더', badge: '3라인+',
    lane: 'MULTI', category: 'multi', color: '#ff4066',
    desc: '어떤 라인이든 소화하는 진정한 멀티플레이어.',
    detail: '특정 라인에 치우치지 않고 모든 포지션에서 준수한 실력을 발휘하는 만능 플레이어입니다.',
    strengths: ['높은 적응력', '다양한 챔피언 풀', '팀 니즈 충족'],
    weakness: ['특출난 강점 부재', '전문성 부족'],
    champions: ['모든 라인 챔피언'],
  },
  {
    code: 'MULTI_CARRY_FLEX', icon: '💥', name: '캐리 플렉서', badge: '3라인+킬',
    lane: 'MULTI', category: 'multi', color: '#ff4066',
    desc: '어디서든 캐리하는 압도적 실력자.',
    detail: '어떤 라인에 가더라도 높은 킬과 딜량으로 게임을 캐리하는 압도적인 플레이어입니다.',
    strengths: ['어디서든 캐리', '높은 개인 기량', '강력한 존재감'],
    weakness: ['팀 의존 낮음', '이기적 플레이 가능성'],
    champions: ['고스트', '야스오', '아칼리'],
  },
  {
    code: 'MULTI_SUPPORT_FLEX', icon: '💚', name: '팀 플렉서', badge: '3라인+팀플',
    lane: 'MULTI', category: 'multi', color: '#ff4066',
    desc: '팀원을 위해 어디서든 헌신하는 유형.',
    detail: '어떤 라인에서도 팀원을 돕고 희생하는 플레이를 하는 헌신적인 플레이어입니다.',
    strengths: ['높은 팀 기여', '어시스트 많음', '팀원 보호'],
    weakness: ['개인 캐리력 낮음', '본인 성장 느림'],
    champions: ['서포터형 챔피언 전라인'],
  },
];

// 카테고리별 분류
const CATEGORIES = {
  single: { label: '단일 유형 (15개)', subtitle: '한 라인에서 70% 이상 플레이', color: 'white' },
  dual:   { label: '듀얼 유형 (5개)',  subtitle: '상위 2개 라인 합이 70% 이상', color: '#ff8c1a' },
  multi:  { label: '멀티 유형 (3개)',  subtitle: '3개 이상 라인 각 20% 이상',   color: '#ff4066' },
};

const LANE_LABELS = {
  TOP: { label: '🛡️  TOP 라인', color: '#5b8cff' },
  JG:  { label: '🌿  JUNGLE',   color: '#1aff99' },
  MID: { label: '✨  MID 라인', color: '#8c33ff' },
  BOT: { label: '🏹  BOT 라인', color: '#ffd91a' },
  SUP: { label: '💚  SUPPORT',  color: '#00e5ff' },
};

export default function TypeExplorer() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all'); // all | single | dual | multi

  const filtered = filter === 'all' ? ALL_TYPES : ALL_TYPES.filter(t => t.category === filter);

  // 단일 유형 라인별 그룹핑
  const singleByLane = ['TOP', 'JG', 'MID', 'BOT', 'SUP'].map(lane => ({
    lane,
    ...LANE_LABELS[lane],
    types: ALL_TYPES.filter(t => t.lane === lane),
  }));

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
      {/* 헤더 */}
      <h1 style={{
        fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 40,
        color: 'white', marginBottom: 8, textAlign: 'center',
      }}>
        유형 탐색
      </h1>
      <p style={{ color: 'var(--gray1)', fontSize: 16, textAlign: 'center', marginBottom: 40 }}>
        23가지 게이머 유형을 탐색하고 나만의 플레이 스타일을 발견하세요
      </p>

      {/* 필터 탭 */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 40 }}>
        {[
          { key: 'all',    label: '전체 (23개)' },
          { key: 'single', label: '단일 (15개)' },
          { key: 'dual',   label: '듀얼 (5개)' },
          { key: 'multi',  label: '멀티 (3개)' },
        ].map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            style={{
              padding: '8px 20px', borderRadius: 10,
              border: `1px solid ${filter === f.key ? 'var(--cyan)' : 'var(--border)'}`,
              background: filter === f.key ? 'rgba(0,229,255,0.15)' : 'var(--surface)',
              color: filter === f.key ? 'var(--cyan)' : 'var(--gray1)',
              fontSize: 13, fontWeight: filter === f.key ? 600 : 400,
              cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Exo 2',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* 단일 유형 - 라인별 그룹 */}
      {(filter === 'all' || filter === 'single') && (
        <div style={{ marginBottom: 40 }}>
          {/* 섹션 타이틀 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <div style={{ width: 4, height: 22, background: 'white', borderRadius: 2 }} />
            <div>
              <div style={{ color: 'white', fontSize: 18, fontWeight: 700 }}>단일 유형 (15개)</div>
              <div style={{ color: 'var(--gray2)', fontSize: 12 }}>한 라인에서 70% 이상 플레이 — 라인 전문가</div>
            </div>
          </div>

          {singleByLane.map(({ lane, label, color, types }) => (
            <div key={lane} style={{ marginBottom: 28 }}>
              {/* 라인 배지 */}
              <div style={{
                display: 'inline-flex', alignItems: 'center',
                padding: '5px 14px', borderRadius: 8,
                background: `${color}18`, border: `1px solid ${color}`,
                color, fontSize: 12, fontWeight: 700, marginBottom: 12,
              }}>
                {label}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                {types.map(type => (
                  <TypeCard
                    key={type.code}
                    type={type}
                    selected={selected?.code === type.code}
                    onSelect={setSelected}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 듀얼 유형 */}
      {(filter === 'all' || filter === 'dual') && (
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <div style={{ width: 4, height: 22, background: '#ff8c1a', borderRadius: 2 }} />
            <div>
              <div style={{ color: 'white', fontSize: 18, fontWeight: 700 }}>듀얼 유형 (5개)</div>
              <div style={{ color: 'var(--gray2)', fontSize: 12 }}>상위 2개 라인 합이 70% 이상 — 2개 라인 혼합</div>
            </div>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', padding: '5px 14px', borderRadius: 8, background: 'rgba(255,140,26,0.18)', border: '1px solid #ff8c1a', color: '#ff8c1a', fontSize: 12, fontWeight: 700, marginBottom: 12 }}>
            ⚡  듀얼 라인
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
            {ALL_TYPES.filter(t => t.category === 'dual').map(type => (
              <TypeCard key={type.code} type={type} selected={selected?.code === type.code} onSelect={setSelected} />
            ))}
          </div>
        </div>
      )}

      {/* 멀티 유형 */}
      {(filter === 'all' || filter === 'multi') && (
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <div style={{ width: 4, height: 22, background: '#ff4066', borderRadius: 2 }} />
            <div>
              <div style={{ color: 'white', fontSize: 18, fontWeight: 700 }}>멀티 유형 (3개)</div>
              <div style={{ color: 'var(--gray2)', fontSize: 12 }}>상위 3개 라인 각 20% 이상 — 멀티 포지션</div>
            </div>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', padding: '5px 14px', borderRadius: 8, background: 'rgba(255,64,102,0.18)', border: '1px solid #ff4066', color: '#ff4066', fontSize: 12, fontWeight: 700, marginBottom: 12 }}>
            🌟  멀티 라인
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {ALL_TYPES.filter(t => t.category === 'multi').map(type => (
              <TypeCard key={type.code} type={type} selected={selected?.code === type.code} onSelect={setSelected} />
            ))}
          </div>
        </div>
      )}

      {/* 상세 정보 패널 */}
      {selected && (
        <div style={{
          background: 'var(--card)', borderRadius: 20,
          border: `2px solid ${selected.color}`,
          overflow: 'hidden', marginTop: 20,
          animation: 'fadeInUp 0.3s ease-out',
        }}>
          <div style={{ height: 5, background: selected.color }} />
          <div style={{ padding: '32px 40px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24, marginBottom: 28 }}>
              <div style={{
                width: 64, height: 64, borderRadius: 16, fontSize: 32,
                background: `${selected.color}20`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                {selected.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'inline-block', padding: '3px 10px', borderRadius: 8, background: `${selected.color}20`, color: selected.color, fontSize: 12, fontWeight: 600, marginBottom: 8 }}>
                  {selected.badge}
                </div>
                <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 30, color: 'white', marginBottom: 8 }}>
                  {selected.name}
                </h2>
                <p style={{ color: 'var(--gray1)', fontSize: 15, lineHeight: 1.6 }}>{selected.detail}</p>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: 'var(--gray2)', fontSize: 20, cursor: 'pointer' }}>✕</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              <InfoBox title="✅ 강점" color="#1aff99" items={selected.strengths} />
              <InfoBox title="⚠️ 약점" color="#ff4066" items={selected.weakness} />
              <InfoBox title="🏆 추천 챔피언" color={selected.color} items={selected.champions} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── 유형 카드 ──
function TypeCard({ type, selected, onSelect }) {
  return (
    <div
      onClick={() => onSelect(selected ? null : type)}
      style={{
        borderRadius: 14, background: 'var(--card)', overflow: 'hidden',
        border: `1.5px solid ${selected ? type.color : type.color + '33'}`,
        cursor: 'pointer', transition: 'all 0.2s',
        transform: selected ? 'translateY(-3px)' : 'none',
        boxShadow: selected ? `0 6px 24px ${type.color}30` : 'none',
      }}
    >
      <div style={{ height: 4, background: type.color }} />
      <div style={{ padding: '14px 14px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, fontSize: 16, background: `${type.color}20`, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {type.icon}
          </div>
          <div>
            <div style={{ display: 'inline-block', padding: '1px 7px', borderRadius: 5, background: `${type.color}20`, color: type.color, fontSize: 10, fontWeight: 600, marginBottom: 3 }}>
              {type.badge}
            </div>
            <div style={{ color: 'white', fontSize: 12, fontWeight: 700, lineHeight: 1.3 }}>{type.name}</div>
          </div>
        </div>
        <p style={{ color: 'var(--gray1)', fontSize: 11, lineHeight: 1.5, margin: 0 }}>{type.desc}</p>
      </div>
    </div>
  );
}

// ── 정보 박스 ──
function InfoBox({ title, color, items }) {
  return (
    <div style={{ background: `${color}10`, border: `1px solid ${color}30`, borderRadius: 12, padding: 20 }}>
      <div style={{ color, fontSize: 13, fontWeight: 700, marginBottom: 12 }}>{title}</div>
      {items.map(item => (
        <div key={item} style={{ color: 'var(--gray1)', fontSize: 13, marginBottom: 6 }}>• {item}</div>
      ))}
    </div>
  );
}

import React, { useState } from 'react';

const guides = [
  {
    category: '시작하기',
    icon: '🚀',
    items: [
      { title: '서비스 소개', desc: 'GamerType이 무엇인지 알아보세요.', content: 'GamerType은 Riot Games API를 활용하여 소환사의 게임 데이터를 분석하고 게이머 유형을 분류하는 서비스입니다. AI 알고리즘이 수십 게임의 플레이 패턴을 분석하여 당신만의 게이머 DNA를 발견해드립니다.' },
      { title: '분석 방법', desc: '3단계로 간단하게 분석해보세요.', content: '1단계: 소환사명과 태그를 입력합니다. 2단계: 데이터 수집 후 AI가 최근 20경기를 분석합니다. 3단계: 5가지 지표(전략/반응/팀플/창의/적응)를 기반으로 게이머 유형이 결정됩니다.' },
      { title: 'API 키 안내', desc: '개발 환경 설정 방법을 확인하세요.', content: '개발 환경에서는 Riot Developer Portal에서 Development API Key를 발급받아 사용합니다. 이 키는 24시간마다 재발급이 필요하며, 실제 서비스에서는 Production Key가 사용됩니다.' },
    ]
  },
  {
    category: '유형별 가이드',
    icon: '🎮',
    items: [
      { title: '전략적 지휘관 공략', desc: '비전과 오브젝트 관리로 승리하는 법.', content: '비전 장악을 통한 맵 통제, 오브젝트 우선순위 설정, 팀 합류 타이밍 등을 중점적으로 연습하세요. 와드 배치 위치를 외우고 미드 게임 전환점을 놓치지 마세요.' },
      { title: '공격형 돌격수 공략', desc: '적극적인 교전으로 게임을 캐리하는 법.', content: '상대 정글 동선 파악, 1대1 교전 능력 향상, 스노볼 굴리기가 핵심입니다. 솔로킬 상황을 만들고 미드-정글 연계를 통해 라인전에서 우위를 점하세요.' },
      { title: '협력형 서포터 공략', desc: '팀원을 살려 승리를 설계하는 법.', content: '봇 라인 폭파력, 로밍 타이밍, 오브젝트 시야 장악이 핵심입니다. 바텀 라인 주도권을 잡고 미드 로밍으로 다른 라인을 도와주세요.' },
    ]
  },
  {
    category: '점수 이해하기',
    icon: '📊',
    items: [
      { title: '전략 점수란?', desc: '비전과 어시스트 기반 점수입니다.', content: '비전 스코어 × 1.2 + 어시스트 × 2.5 + 승리 보너스로 계산됩니다. 와드를 많이 설치하고 팀원을 도울수록 높아집니다.' },
      { title: '반응 점수란?', desc: '킬과 CC 기여 기반 점수입니다.', content: '킬 × 6 + CC 기여시간 × 0.5 + KDA × 3으로 계산됩니다. 적극적인 교전과 CC기 활용도가 높을수록 높아집니다.' },
      { title: '적응 점수란?', desc: 'CS와 골드 효율 기반 점수입니다.', content: 'CS/min × 5 + 골드 × 2 + KDA × 2로 계산됩니다. 꾸준한 CS와 효율적인 골드 획득이 높은 점수를 만듭니다.' },
    ]
  },
];

export default function Guide() {
  const [openItem, setOpenItem] = useState(null);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '60px 24px' }}>
      <h1 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 40, color: 'white', marginBottom: 8, textAlign: 'center' }}>
        가이드
      </h1>
      <p style={{ color: 'var(--gray1)', fontSize: 16, textAlign: 'center', marginBottom: 48 }}>
        GamerType 서비스 이용 방법과 유형별 공략 가이드를 확인하세요
      </p>

      {guides.map((section) => (
        <div key={section.category} style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <span style={{ fontSize: 24 }}>{section.icon}</span>
            <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 24, color: 'white' }}>
              {section.category}
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {section.items.map((item) => {
              const key = `${section.category}-${item.title}`;
              const isOpen = openItem === key;
              return (
                <div key={item.title} style={{
                  background: 'var(--card)', borderRadius: 12,
                  border: `1px solid ${isOpen ? 'rgba(0,229,255,0.4)' : 'var(--border)'}`,
                  overflow: 'hidden', transition: 'border 0.2s',
                }}>
                  <button
                    onClick={() => setOpenItem(isOpen ? null : key)}
                    style={{
                      width: '100%', padding: '20px 24px',
                      background: 'none', border: 'none', cursor: 'pointer',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    }}
                  >
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ color: 'white', fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{item.title}</div>
                      <div style={{ color: 'var(--gray2)', fontSize: 13 }}>{item.desc}</div>
                    </div>
                    <span style={{ color: 'var(--cyan)', fontSize: 18, transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'none' }}>
                      ▼
                    </span>
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 24px 24px', color: 'var(--gray1)', fontSize: 14, lineHeight: 1.8, borderTop: '1px solid var(--border)' }}>
                      <div style={{ paddingTop: 20 }}>{item.content}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

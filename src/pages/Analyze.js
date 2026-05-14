import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

// 유형 코드 → 상세 정보 매핑
const TYPE_INFO = {
  TOP_TANK:           { name: '철벽 수호자',    icon: '🛡️', color: '#5b8cff', lane: 'TOP', badge: '탱커형' },
  TOP_DUELIST:        { name: '고독한 싸움꾼',   icon: '⚔️', color: '#5b8cff', lane: 'TOP', badge: '결투형' },
  TOP_SPLIT:          { name: '분열자(애매함)',   icon: '🪓', color: '#5b8cff', lane: 'TOP', badge: '분열형' },
  JG_GANKER:          { name: '갱킹 사냥꾼',    icon: '🐆', color: '#1aff99', lane: 'JG',  badge: '공격형' },
  JG_OBJ:             { name: '마에스트로',     icon: '🏆', color: '#1aff99', lane: 'JG',  badge: '전략형' },
  JG_FARMER:          { name: '농부',           icon: '🌾', color: '#1aff99', lane: 'JG',  badge: '파밍형' },
  MID_ROAMER:         { name: '유랑자',         icon: '🗺️', color: '#8c33ff', lane: 'MID', badge: '전략형' },
  MID_ASSASSIN:       { name: '암살자 본능',    icon: '🗡️', color: '#8c33ff', lane: 'MID', badge: '암살형' },
  MID_MAGE:           { name: '포킹 전문가',    icon: '🔮', color: '#8c33ff', lane: 'MID', badge: '원거리형' },
  BOT_SNIPER:         { name: '안전 주의자',    icon: '🎯', color: '#ffd91a', lane: 'BOT', badge: '정밀형' },
  BOT_HYPER:          { name: '하이퍼 캐리',    icon: '⚡', color: '#ffd91a', lane: 'BOT', badge: '후반형' },
  BOT_FIGHTER:        { name: '파이터',         icon: '🥊', color: '#ffd91a', lane: 'BOT', badge: '공격형' },
  SUP_HEALER:         { name: '수호천사',       icon: '💊', color: '#00e5ff', lane: 'SUP', badge: '보호형' },
  SUP_ENGAGE:         { name: '파괴공작원',     icon: '💥', color: '#00e5ff', lane: 'SUP', badge: '이니시형' },
  SUP_VISION:         { name: '시아 수집가',    icon: '👁️', color: '#00e5ff', lane: 'SUP', badge: '전략형' },
  DUAL_TOP_JG:        { name: '정글 개척자',    icon: '🗺️', color: '#ff8c1a', lane: 'TOP+JG',  badge: 'TOP+JG' },
  DUAL_MID_JG:        { name: '미드 정글 듀오', icon: '⚡', color: '#ff8c1a', lane: 'MID+JG',  badge: 'MID+JG' },
  DUAL_BOT_SUP:       { name: '봇 라인 장인',   icon: '🎯', color: '#ff8c1a', lane: 'BOT+SUP', badge: 'BOT+SUP' },
  DUAL_TOP_MID:       { name: '솔로 라이너',    icon: '🔥', color: '#ff8c1a', lane: 'TOP+MID', badge: 'TOP+MID' },
  DUAL_MID_SUP:       { name: '유틸 마법사',    icon: '🔮', color: '#ff8c1a', lane: 'MID+SUP', badge: 'MID+SUP' },
  MULTI_FLEX:         { name: '올라운더',       icon: '🌟', color: '#ff4066', lane: 'MULTI', badge: '3라인+' },
  MULTI_CARRY_FLEX:   { name: '캐리 플렉서',    icon: '💥', color: '#ff4066', lane: 'MULTI', badge: '3라인+킬' },
  MULTI_SUPPORT_FLEX: { name: '팀 플렉서',      icon: '💚', color: '#ff4066', lane: 'MULTI', badge: '3라인+팀플' },
};

const SCORE_LABELS = {
  strategy:     { label: '전략 지수', color: '#00e5ff' },
  reaction:     { label: '반응 속도', color: '#8c33ff' },
  teamplay:     { label: '팀플레이',  color: '#1aff99' },
  creativity:   { label: '창의성',    color: '#ffd91a' },
  adaptability: { label: '적응력',    color: '#ff8c1a' },
};

const LANE_COLORS = {
  TOP: '#5b8cff', JG: '#1aff99', MID: '#8c33ff', BOT: '#ffd91a', SUP: '#00e5ff',
};

const API_URL = 'http://1.234.20.233:3000';

export default function Analyze() {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [gameName, setGameName] = useState('');
  const [tagLine, setTagLine] = useState('KR1');
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  const [summoner, setSummoner] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState('');

  // 홈에서 넘어온 검색어 자동 입력
  useEffect(() => {
    const name = searchParams.get('gameName');
    const tag  = searchParams.get('tagLine');
    if (name) setGameName(name);
    if (tag)  setTagLine(tag);
  }, [searchParams]);

  // 1단계: 소환사 조회
  const handleSearch = async () => {
    if (!gameName || !tagLine) return;
    setLoading(true);
    setLoadingMsg('소환사 정보를 조회하는 중...');
    setError('');
    try {
      const res = await fetch(
        `${API_URL}/api/summoner?gameName=${encodeURIComponent(gameName)}&tagLine=${tagLine.toUpperCase()}`
      );
      const data = await res.json();
      if (data.success) {
        setSummoner(data.summoner);
        setStep(2);
      } else {
        setError(data.error || '소환사를 찾을 수 없습니다.');
      }
    } catch {
      setError('서버 연결에 실패했습니다. 백엔드가 실행 중인지 확인해주세요.');
    }
    setLoading(false);
  };

  // 2단계: 매치 수집 + 분석
  const handleAnalyze = async () => {
    setLoading(true);
    setError('');
    try {
      setLoadingMsg('최근 매치 기록을 수집하는 중... (최대 30초)');
      await fetch(`${API_URL}/api/matches?puuid=${summoner.puuid}`);

      setLoadingMsg('플레이 스타일을 분석하는 중...');
      const res = await fetch(`${API_URL}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ puuid: summoner.puuid }),
      });
      const data = await res.json();
      if (data.success) {
        setAnalysis(data.analysis);
        setStep(3);
      } else {
        setError(data.error || '분석 중 오류가 발생했습니다.');
      }
    } catch {
      setError('분석 요청에 실패했습니다.');
    }
    setLoading(false);
  };

  const reset = () => {
    setStep(1); setGameName(''); setSummoner(null); setAnalysis(null); setError('');
  };

  // 유형 정보 가져오기
  const typeInfo = analysis ? TYPE_INFO[analysis.gamerType?.code] || {
    name: analysis.gamerType?.name || '알 수 없음',
    icon: analysis.gamerType?.icon || '🎮',
    color: analysis.gamerType?.color || '#00e5ff',
    lane: '-', badge: '-',
  } : null;

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '60px 24px' }}>
      <h1 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 40, color: 'white', marginBottom: 8, textAlign: 'center' }}>
        게이머 유형 분석
      </h1>
      <p style={{ color: 'var(--gray1)', fontSize: 16, textAlign: 'center', marginBottom: 48 }}>
        소환사명을 입력하고 당신의 게이머 DNA를 분석해보세요
      </p>

      {/* 스텝 인디케이터 */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 40 }}>
        {['소환사 검색', '데이터 분석', '결과 확인'].map((label, i) => (
          <React.Fragment key={label}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: step > i ? 'var(--cyan)' : step === i + 1 ? 'rgba(0,229,255,0.2)' : 'var(--surface)',
                border: `2px solid ${step >= i + 1 ? 'var(--cyan)' : 'var(--border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 700,
                color: step > i ? 'var(--bg)' : step === i + 1 ? 'var(--cyan)' : 'var(--gray2)',
              }}>
                {step > i ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: 13, color: step === i + 1 ? 'var(--cyan)' : 'var(--gray2)', fontWeight: step === i + 1 ? 600 : 400 }}>
                {label}
              </span>
            </div>
            {i < 2 && <div style={{ width: 40, height: 1, background: step > i + 1 ? 'var(--cyan)' : 'var(--border)' }} />}
          </React.Fragment>
        ))}
      </div>

      {/* 에러 */}
      {error && (
        <div style={{ background: 'rgba(255,64,102,0.1)', border: '1px solid rgba(255,64,102,0.3)', borderRadius: 12, padding: '12px 20px', marginBottom: 24, color: '#ff4066', fontSize: 14 }}>
          ⚠️ {error}
        </div>
      )}

      {/* 1단계: 소환사 검색 */}
      {step === 1 && (
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 20, padding: 40 }}>
          <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 24, color: 'white', marginBottom: 24 }}>소환사 검색</h2>
          <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
            <input
              value={gameName}
              onChange={e => setGameName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="소환사명#태그"
              style={{ flex: 2, height: 52, padding: '0 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'white', fontSize: 15, outline: 'none', fontFamily: 'Exo 2' }}
            />
            <input
              value={tagLine}
              onChange={e => setTagLine(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="태그 (예: KR1)"
              style={{ flex: 1, height: 52, padding: '0 16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, color: 'white', fontSize: 15, outline: 'none', fontFamily: 'Exo 2' }}
            />
          </div>
          <button
            onClick={handleSearch}
            disabled={loading || !gameName}
            style={{
              width: '100%', height: 52, borderRadius: 10,
              background: loading || !gameName ? 'var(--border)' : 'var(--cyan)',
              color: loading || !gameName ? 'var(--gray2)' : 'var(--bg)',
              border: 'none', fontSize: 15, fontWeight: 700,
              cursor: loading || !gameName ? 'not-allowed' : 'pointer',
              fontFamily: 'Exo 2',
            }}
          >
            {loading ? loadingMsg : '검색하기'}
          </button>
        </div>
      )}

      {/* 2단계: 소환사 확인 + 분석 */}
      {step === 2 && summoner && (
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 20, padding: 40 }}>
          <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 24, color: 'white', marginBottom: 24 }}>소환사 확인</h2>

          {/* 소환사 정보 */}
          <div style={{ background: 'var(--surface)', borderRadius: 12, padding: 24, marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ width: 64, height: 64, borderRadius: 12, background: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>🎮</div>
              <div>
                <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 24, color: 'white', marginBottom: 4 }}>
                  {summoner.gameName} <span style={{ color: 'var(--gray2)', fontSize: 16 }}>#{summoner.tagLine}</span>
                </div>
                <div style={{ color: 'var(--gray1)', fontSize: 14 }}>레벨 {summoner.summonerLevel} · {summoner.region}</div>
              </div>
            </div>

            {summoner.ranked?.length > 0 && (
              <div style={{ marginTop: 20, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {summoner.ranked.map(r => (
                  <div key={r.queueType} style={{ padding: '10px 16px', borderRadius: 10, background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.2)' }}>
                    <div style={{ color: 'var(--gray2)', fontSize: 11, marginBottom: 4 }}>
                      {r.queueType === 'RANKED_SOLO_5x5' ? '솔로랭크' : '자유랭크'}
                    </div>
                    <div style={{ color: 'var(--cyan)', fontWeight: 700, fontSize: 18 }}>{r.tier} {r.rank}</div>
                    <div style={{ color: 'var(--gray1)', fontSize: 12 }}>{r.leaguePoints} LP · {r.winRate}% 승률</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={() => { setStep(1); setSummoner(null); }} style={{ flex: 1, height: 52, borderRadius: 10, background: 'transparent', border: '1px solid var(--border)', color: 'var(--gray1)', fontSize: 15, cursor: 'pointer', fontFamily: 'Exo 2' }}>
              다시 검색
            </button>
            <button
              onClick={handleAnalyze}
              disabled={loading}
              style={{ flex: 2, height: 52, borderRadius: 10, background: loading ? 'var(--border)' : 'var(--cyan)', color: loading ? 'var(--gray2)' : 'var(--bg)', border: 'none', fontSize: 15, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'Exo 2' }}
            >
              {loading ? loadingMsg : '유형 분석 시작 →'}
            </button>
          </div>
        </div>
      )}

      {/* 3단계: 분석 결과 */}
      {step === 3 && analysis && typeInfo && (
        <div>
          {/* 유형 결과 카드 */}
          <div style={{ background: 'var(--card)', borderRadius: 20, overflow: 'hidden', border: `2px solid ${typeInfo.color}`, marginBottom: 20 }}>
            <div style={{ height: 6, background: typeInfo.color }} />
            <div style={{ padding: 40 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
                <div style={{ width: 72, height: 72, borderRadius: 16, fontSize: 36, background: `${typeInfo.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {typeInfo.icon}
                </div>
                <div>
                  <div style={{ color: 'var(--gray2)', fontSize: 12, marginBottom: 4, letterSpacing: 1 }}>당신의 게이머 유형</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 36, color: 'white', margin: 0 }}>
                      {typeInfo.name}
                    </h2>
                    <span style={{ padding: '3px 10px', borderRadius: 8, background: `${typeInfo.color}20`, color: typeInfo.color, fontSize: 12, fontWeight: 600 }}>
                      {typeInfo.badge}
                    </span>
                  </div>
                  <p style={{ color: 'var(--gray1)', fontSize: 15, margin: 0 }}>{analysis.gamerType?.description}</p>
                </div>
              </div>

              {/* 카테고리 + 라인 정보 */}
              <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
                <div style={{ padding: '8px 16px', borderRadius: 10, background: `${typeInfo.color}15`, border: `1px solid ${typeInfo.color}40` }}>
                  <div style={{ color: 'var(--gray2)', fontSize: 11, marginBottom: 2 }}>분류</div>
                  <div style={{ color: typeInfo.color, fontWeight: 700, fontSize: 14 }}>
                    {analysis.gamerType?.category === 'single' ? '단일 유형' : analysis.gamerType?.category === 'dual' ? '듀얼 유형' : '멀티 유형'}
                  </div>
                </div>
                <div style={{ padding: '8px 16px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)' }}>
                  <div style={{ color: 'var(--gray2)', fontSize: 11, marginBottom: 2 }}>주 라인</div>
                  <div style={{ color: LANE_COLORS[analysis.primaryLane] || 'white', fontWeight: 700, fontSize: 14 }}>
                    {analysis.primaryLane || '-'}
                  </div>
                </div>
                {analysis.secondaryLane && (
                  <div style={{ padding: '8px 16px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)' }}>
                    <div style={{ color: 'var(--gray2)', fontSize: 11, marginBottom: 2 }}>부 라인</div>
                    <div style={{ color: LANE_COLORS[analysis.secondaryLane] || 'white', fontWeight: 700, fontSize: 14 }}>
                      {analysis.secondaryLane}
                    </div>
                  </div>
                )}
                <div style={{ padding: '8px 16px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)' }}>
                  <div style={{ color: 'var(--gray2)', fontSize: 11, marginBottom: 2 }}>분석 경기</div>
                  <div style={{ color: 'white', fontWeight: 700, fontSize: 14 }}>{analysis.matchCount}경기</div>
                </div>
              </div>

              {/* 점수 바 */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 28 }}>
                {Object.entries(analysis.scores || {}).map(([key, val]) => (
                  <div key={key}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                      <span style={{ color: 'var(--gray1)', fontSize: 14, fontWeight: 500 }}>{SCORE_LABELS[key]?.label}</span>
                      <span style={{ color: SCORE_LABELS[key]?.color, fontSize: 14, fontWeight: 700 }}>{val}</span>
                    </div>
                    <div style={{ height: 8, borderRadius: 4, background: 'var(--border)' }}>
                      <div style={{ height: '100%', borderRadius: 4, background: SCORE_LABELS[key]?.color, width: `${val}%`, opacity: 0.85, transition: 'width 1s ease' }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* 라인 분포 */}
              {analysis.laneDistribution && (
                <div>
                  <div style={{ color: 'var(--gray2)', fontSize: 12, marginBottom: 12, letterSpacing: 1 }}>라인 플레이 분포</div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {Object.entries(analysis.laneDistribution).map(([lane, pct]) => (
                      pct > 0 && (
                        <div key={lane} style={{ flex: 1, textAlign: 'center' }}>
                          <div style={{ height: 60, background: 'var(--surface)', borderRadius: 8, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', overflow: 'hidden', marginBottom: 4 }}>
                            <div style={{ width: '100%', background: LANE_COLORS[lane] || 'var(--border)', height: `${pct}%`, opacity: 0.7, transition: 'height 1s ease' }} />
                          </div>
                          <div style={{ color: LANE_COLORS[lane] || 'white', fontSize: 11, fontWeight: 700 }}>{lane}</div>
                          <div style={{ color: 'var(--gray2)', fontSize: 11 }}>{pct}%</div>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={reset}
            style={{ width: '100%', height: 52, borderRadius: 10, background: 'transparent', border: '1px solid var(--border)', color: 'var(--gray1)', fontSize: 15, cursor: 'pointer', fontFamily: 'Exo 2' }}
          >
            다시 분석하기
          </button>
        </div>
      )}
    </div>
  );
}

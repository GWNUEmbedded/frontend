import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function Analyze() {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [gameName, setGameName] = useState('');
  const [tagLine, setTagLine] = useState('KR1');
  const [loading, setLoading] = useState(false);
  const [summoner, setSummoner] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState('');

  const API_URL = 'http://localhost:3000';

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

  // 2단계: 매치 수집 + 유형 분석
  const handleAnalyze = async () => {
    setLoading(true);
    setError('');
    try {
      // 매치 수집
      await fetch(`${API_URL}/api/matches?puuid=${summoner.puuid}`);
      // 유형 분석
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

  const scoreLabels = {
    strategy:     '전략 지수',
    reaction:     '반응 속도',
    teamplay:     '팀플레이',
    creativity:   '창의성',
    adaptability: '적응력',
  };
  const scoreColors = {
    strategy:     '#00e5ff',
    reaction:     '#8c33ff',
    teamplay:     '#1aff99',
    creativity:   '#ffd91a',
    adaptability: '#ff8c1a',
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '60px 24px' }}>
      <h1 style={{
        fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 40,
        color: 'white', marginBottom: 8, textAlign: 'center',
      }}>
        게이머 유형 분석
      </h1>
      <p style={{ color: 'var(--gray1)', fontSize: 16, textAlign: 'center', marginBottom: 48 }}>
        소환사명을 입력하고 당신의 게이머 DNA를 분석해보세요
      </p>

      {/* 스텝 인디케이터 */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginBottom: 48 }}>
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
              <span style={{
                fontSize: 13,
                color: step === i + 1 ? 'var(--cyan)' : 'var(--gray2)',
                fontWeight: step === i + 1 ? 600 : 400,
              }}>
                {label}
              </span>
            </div>
            {i < 2 && (
              <div style={{
                width: 40, height: 1,
                background: step > i + 1 ? 'var(--cyan)' : 'var(--border)',
              }} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* 에러 메시지 */}
      {error && (
        <div style={{
          background: 'rgba(255,64,102,0.1)',
          border: '1px solid rgba(255,64,102,0.3)',
          borderRadius: 12, padding: '12px 20px',
          marginBottom: 24, color: '#ff4066', fontSize: 14,
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* 1단계: 소환사 검색 */}
      {step === 1 && (
        <div style={{
          background: 'var(--card)', border: '1px solid var(--border)',
          borderRadius: 20, padding: 40,
        }}>
          <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 24, color: 'white', marginBottom: 24 }}>
            소환사 검색
          </h2>
          <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
            <input
              value={gameName}
              onChange={e => setGameName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="게임 이름 (예: 투 메)"
              style={{
                flex: 2, height: 52, padding: '0 16px',
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 10, color: 'white', fontSize: 15,
                outline: 'none', fontFamily: 'Exo 2',
              }}
            />
            <input
              value={tagLine}
              onChange={e => setTagLine(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="태그 (예: KR1)"
              style={{
                flex: 1, height: 52, padding: '0 16px',
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 10, color: 'white', fontSize: 15,
                outline: 'none', fontFamily: 'Exo 2',
              }}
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
              fontFamily: 'Exo 2', transition: 'all 0.2s',
            }}
          >
            {loading ? '검색 중...' : '검색하기'}
          </button>
        </div>
      )}

      {/* 2단계: 소환사 확인 + 분석 시작 */}
      {step === 2 && summoner && (
        <div style={{
          background: 'var(--card)', border: '1px solid var(--border)',
          borderRadius: 20, padding: 40,
        }}>
          <h2 style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 24, color: 'white', marginBottom: 24 }}>
            소환사 확인
          </h2>

          <div style={{ background: 'var(--surface)', borderRadius: 12, padding: 24, marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{
                width: 64, height: 64, borderRadius: 12,
                background: 'var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28,
              }}>
                🎮
              </div>
              <div>
                <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: 24, color: 'white', marginBottom: 4 }}>
                  {summoner.gameName}{' '}
                  <span style={{ color: 'var(--gray2)', fontSize: 16 }}>#{summoner.tagLine}</span>
                </div>
                <div style={{ color: 'var(--gray1)', fontSize: 14 }}>
                  레벨 {summoner.summonerLevel} · {summoner.region}
                </div>
              </div>
            </div>

            {summoner.ranked?.length > 0 && (
              <div style={{ marginTop: 20, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {summoner.ranked.map((r) => (
                  <div key={r.queueType} style={{
                    padding: '10px 16px', borderRadius: 10,
                    background: 'rgba(0,229,255,0.1)',
                    border: '1px solid rgba(0,229,255,0.2)',
                  }}>
                    <div style={{ color: 'var(--gray2)', fontSize: 11, marginBottom: 4 }}>
                      {r.queueType === 'RANKED_SOLO_5x5' ? '솔로랭크' : '자유랭크'}
                    </div>
                    <div style={{ color: 'var(--cyan)', fontWeight: 700, fontSize: 18 }}>
                      {r.tier} {r.rank}
                    </div>
                    <div style={{ color: 'var(--gray1)', fontSize: 12 }}>
                      {r.leaguePoints} LP · {r.winRate}% 승률
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button
              onClick={() => { setStep(1); setSummoner(null); }}
              style={{
                flex: 1, height: 52, borderRadius: 10,
                background: 'transparent', border: '1px solid var(--border)',
                color: 'var(--gray1)', fontSize: 15, cursor: 'pointer', fontFamily: 'Exo 2',
              }}
            >
              다시 검색
            </button>
            <button
              onClick={handleAnalyze}
              disabled={loading}
              style={{
                flex: 2, height: 52, borderRadius: 10,
                background: loading ? 'var(--border)' : 'var(--cyan)',
                color: loading ? 'var(--gray2)' : 'var(--bg)',
                border: 'none', fontSize: 15, fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'Exo 2',
              }}
            >
              {loading ? '분석 중... (최대 30초)' : '유형 분석 시작 →'}
            </button>
          </div>
        </div>
      )}

      {/* 3단계: 분석 결과 */}
      {step === 3 && analysis && (
        <div>
          <div style={{
            background: 'var(--card)', borderRadius: 20, overflow: 'hidden',
            border: `2px solid ${analysis.gamerType.color}`,
            marginBottom: 24,
          }}>
            <div style={{ height: 6, background: analysis.gamerType.color }} />
            <div style={{ padding: 40 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
                <div style={{
                  width: 72, height: 72, borderRadius: 16, fontSize: 36,
                  background: `${analysis.gamerType.color}20`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {analysis.gamerType.icon}
                </div>
                <div>
                  <div style={{ color: 'var(--gray2)', fontSize: 12, marginBottom: 4, letterSpacing: 1 }}>
                    당신의 게이머 유형
                  </div>
                  <h2 style={{
                    fontFamily: 'Rajdhani', fontWeight: 700,
                    fontSize: 36, color: 'white', marginBottom: 4,
                  }}>
                    {analysis.gamerType.name}
                  </h2>
                  <p style={{ color: 'var(--gray1)', fontSize: 15 }}>
                    {analysis.gamerType.description}
                  </p>
                </div>
              </div>

              {/* 점수 바 */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {Object.entries(analysis.scores).map(([key, val]) => (
                  <div key={key}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ color: 'var(--gray1)', fontSize: 14, fontWeight: 500 }}>
                        {scoreLabels[key]}
                      </span>
                      <span style={{ color: scoreColors[key], fontSize: 14, fontWeight: 700 }}>
                        {val}
                      </span>
                    </div>
                    <div style={{ height: 8, borderRadius: 4, background: 'var(--border)' }}>
                      <div style={{
                        height: '100%', borderRadius: 4,
                        background: scoreColors[key],
                        width: `${val}%`, opacity: 0.85,
                        transition: 'width 1s ease',
                      }} />
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 24, color: 'var(--gray2)', fontSize: 13 }}>
                분석된 매치 수: {analysis.matchCount}경기
              </div>
            </div>
          </div>

          <button
            onClick={() => { setStep(1); setGameName(''); setSummoner(null); setAnalysis(null); }}
            style={{
              width: '100%', height: 52, borderRadius: 10,
              background: 'transparent', border: '1px solid var(--border)',
              color: 'var(--gray1)', fontSize: 15, cursor: 'pointer', fontFamily: 'Exo 2',
            }}
          >
            다시 분석하기
          </button>
        </div>
      )}
    </div>
  );
}

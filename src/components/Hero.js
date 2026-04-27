import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const stats = [
  { val: '2.4M+', label: '분석된 게이머' },
  { val: '47개',  label: '지원 게임' },
  { val: '98.2%', label: '분석 정확도' },
  { val: '0.8s',  label: '평균 분석 시간' },
];

const platforms = ['🎮 PC', '🎯 Console', '📱 Mobile'];

export default function Hero() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState('🎮 PC');

  const handleSearch = () => {
    if (!query.trim()) return;
    const parts = query.split('#');
    const gameName = parts[0].trim();
    const tagLine  = parts[1]?.trim() || 'KR1';
    navigate(`/analyze?gameName=${encodeURIComponent(gameName)}&tagLine=${tagLine.toUpperCase()}`);
  };

  return (
    <section className="grid-bg" style={{
      position: 'relative', minHeight: '100vh',
      paddingTop: 72, overflow: 'hidden',
    }}>
      {/* 배경 글로우 */}
      <div style={{
        position: 'absolute', top: 80, left: '25%',
        width: 700, height: 500, borderRadius: '50%',
        background: 'rgba(140,51,255,0.08)', filter: 'blur(120px)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: 100, left: '35%',
        width: 550, height: 400, borderRadius: '50%',
        background: 'rgba(0,229,255,0.05)', filter: 'blur(100px)',
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative', maxWidth: 1440, margin: '0 auto',
        padding: '80px 60px 100px',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        textAlign: 'center',
      }}>
        {/* 배지 */}
        <div className="animate-fade-in" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 16px', borderRadius: 20,
          border: '1px solid rgba(0,229,255,0.3)',
          background: 'rgba(0,229,255,0.08)', marginBottom: 32,
        }}>
          <span style={{ color: 'var(--cyan)', fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>
            ⚡ Game API 기반 정밀 분석 엔진
          </span>
        </div>

        {/* 타이틀 */}
        <h1 className="animate-fade-in-up delay-100" style={{
          fontFamily: 'Rajdhani', fontWeight: 700,
          lineHeight: 1.05, marginBottom: 24,
        }}>
          <span style={{ display: 'block', fontSize: 68, color: 'white' }}>
            당신의 게이머 유형을
          </span>
          <span style={{
            display: 'block', fontSize: 68, color: 'var(--cyan)',
            textShadow: '0 0 20px rgba(0,229,255,0.5)',
          }}>
            AI가 분석해드립니다
          </span>
        </h1>

        {/* 서브타이틀 */}
        <p className="animate-fade-in-up delay-200" style={{
          color: 'var(--gray1)', fontSize: 18, lineHeight: 1.7,
          marginBottom: 48, maxWidth: 680,
        }}>
          전적, 플레이 스타일, 승부욕, 소통 방식까지 — 수천 개의 매치 데이터를 기반으로
          당신만의 게이머 DNA를 분석하고 숨겨진 강점을 발견하세요.
        </p>

        {/* 검색창 */}
        <div className="animate-fade-in-up delay-300" style={{
          display: 'flex', width: '100%', maxWidth: 640, marginBottom: 16,
        }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="소환사명#태그 (예: 투 메#KR1)"
            style={{
              flex: 1, height: 66, padding: '0 20px',
              background: 'var(--surface)',
              border: '1.5px solid var(--border)',
              borderRight: 'none',
              borderRadius: '12px 0 0 12px',
              color: 'white', fontSize: 15,
              outline: 'none', fontFamily: 'Exo 2',
            }}
          />
          <button
            onClick={handleSearch}
            style={{
              height: 66, padding: '0 28px',
              background: query.trim() ? 'var(--cyan)' : 'var(--border)',
              color: query.trim() ? 'var(--bg)' : 'var(--gray2)',
              border: 'none', borderRadius: '0 12px 12px 0',
              fontSize: 14, fontWeight: 700,
              cursor: query.trim() ? 'pointer' : 'not-allowed',
              fontFamily: 'Exo 2', whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}
          >
            분석 시작
          </button>
        </div>

        {/* 입력 힌트 */}
        <p style={{ color: 'var(--gray2)', fontSize: 12, marginBottom: 32 }}>
          💡 소환사명#태그 형식으로 입력하거나, 태그 없이 입력하면 KR1로 자동 설정됩니다
        </p>

        {/* 플랫폼 칩 */}
        <div className="animate-fade-in-up delay-400" style={{
          display: 'flex', gap: 12, marginBottom: 72,
        }}>
          {platforms.map((p) => (
            <button
              key={p}
              onClick={() => setPlatform(p)}
              style={{
                padding: '6px 16px', borderRadius: 6,
                border: `1px solid ${platform === p ? 'rgba(0,229,255,0.6)' : 'var(--border)'}`,
                background: platform === p ? 'rgba(0,229,255,0.15)' : 'var(--surface)',
                color: platform === p ? 'var(--cyan)' : 'var(--gray1)',
                fontSize: 12, fontWeight: 500, cursor: 'pointer',
                transition: 'all 0.2s', fontFamily: 'Exo 2',
              }}
            >
              {p}
            </button>
          ))}
        </div>

        {/* 통계 */}
        <div className="animate-fade-in-up delay-500" style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 48, width: '100%', maxWidth: 760,
        }}>
          {stats.map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'Rajdhani', fontWeight: 700,
                fontSize: 32, color: 'var(--cyan)', lineHeight: 1, marginBottom: 6,
              }}>
                {s.val}
              </div>
              <div style={{ color: 'var(--gray2)', fontSize: 13 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

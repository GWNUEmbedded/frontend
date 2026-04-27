import React from 'react';

export default function CTABanner() {
  return (
    <section style={{ padding: '0 0 64px' }}>
      <div style={{ maxWidth: 1440, margin: '0 auto', padding: '0 60px' }}>
        <div style={{
          position: 'relative', borderRadius: 24,
          background: 'var(--card)',
          border: '1.5px solid rgba(0,229,255,0.3)',
          overflow: 'hidden', padding: '56px 64px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32,
        }}>
          {/* 배경 글로우 */}
          <div style={{
            position: 'absolute', top: 0, left: '33%',
            width: 500, height: '100%', borderRadius: '50%',
            background: 'rgba(140,51,255,0.06)', filter: 'blur(80px)',
            pointerEvents: 'none',
          }} />

          {/* 텍스트 */}
          <div style={{ position: 'relative' }}>
            <h2 style={{
              fontFamily: 'Rajdhani', fontWeight: 700,
              fontSize: 32, color: 'white', marginBottom: 12,
            }}>
              지금 바로 무료로 시작하세요
            </h2>
            <p style={{ color: 'var(--gray1)', fontSize: 15 }}>
              가입 없이도 3회 무료 분석 가능 · 30초 만에 결과 확인
            </p>
          </div>

          {/* 버튼 */}
          <div style={{ display: 'flex', gap: 12, flexShrink: 0, position: 'relative' }}>
            <button className="btn-cyan" style={{
              padding: '12px 24px', borderRadius: 12,
              background: 'var(--cyan)', color: 'var(--bg)',
              border: 'none', fontSize: 14, fontWeight: 700,
              cursor: 'pointer', fontFamily: 'Exo 2', whiteSpace: 'nowrap',
            }}>
              무료 분석 시작 →
            </button>
            <button style={{
              padding: '12px 24px', borderRadius: 12,
              background: 'var(--card)',
              border: '1.5px solid var(--border)',
              color: 'var(--gray1)', fontSize: 14, fontWeight: 500,
              cursor: 'pointer', fontFamily: 'Exo 2', whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}>
              데모 보기
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

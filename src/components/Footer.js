import React from 'react';

const footerLinks = ['서비스 소개', '개인정보처리방침', '이용약관', '문의하기'];
const socials = ['Twitter', 'Discord', 'GitHub'];

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
      <div style={{
        maxWidth: 1440, margin: '0 auto', padding: '40px 60px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24,
        flexWrap: 'wrap',
      }}>
        {/* 로고 + 저작권 */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 6,
              border: '1px solid rgba(0,229,255,0.6)',
              background: 'rgba(0,229,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, color: 'var(--cyan)', fontSize: 11 }}>GT</span>
            </div>
            <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, color: 'white', fontSize: 15 }}>
              GamerType
            </span>
          </div>
          <p style={{ color: '#444768', fontSize: 13 }}>
            © 2026 GamerType. All rights reserved.
          </p>
        </div>

        {/* 링크 */}
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          {footerLinks.map((link) => (
            <a key={link} href="#" style={{
              color: 'var(--gray2)', fontSize: 13, textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--gray1)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--gray2)'}
            >
              {link}
            </a>
          ))}
        </div>

        {/* 소셜 */}
        <div style={{ display: 'flex', gap: 16 }}>
          {socials.map((s) => (
            <a key={s} href="#" style={{
              color: '#444768', fontSize: 12, textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--cyan)'}
            onMouseLeave={(e) => e.target.style.color = '#444768'}
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

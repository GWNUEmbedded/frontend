import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: '홈',      path: '/' },
  { label: '분석하기', path: '/analyze' },
  { label: '유형 탐색', path: '/types' },
  { label: '랭킹',    path: '/ranking' },
  { label: '가이드',  path: '/guide' },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      height: 72, background: 'rgba(17,18,36,0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        maxWidth: 1440, margin: '0 auto', padding: '0 60px',
        height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* 로고 */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            border: '1.5px solid rgba(0,229,255,0.6)',
            background: 'rgba(0,229,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, color: 'var(--cyan)', fontSize: 13 }}>GT</span>
          </div>
          <span style={{ fontFamily: 'Rajdhani', fontWeight: 700, color: 'white', fontSize: 18, letterSpacing: 1 }}>
            GamerType
          </span>
        </Link>

        {/* 네비 링크 */}
        <ul style={{ display: 'flex', alignItems: 'center', gap: 32, listStyle: 'none' }}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <li key={link.path}>
                <Link
                  to={link.path}
                  style={{
                    textDecoration: 'none',
                    fontSize: 14, fontWeight: isActive ? 600 : 400,
                    color: isActive ? 'var(--cyan)' : 'var(--gray1)',
                    transition: 'color 0.2s',
                    fontFamily: 'Exo 2',
                    borderBottom: isActive ? '2px solid var(--cyan)' : '2px solid transparent',
                    paddingBottom: 4,
                  }}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA 버튼 */}
        <Link to="/analyze" style={{ textDecoration: 'none' }}>
          <button style={{
            padding: '8px 18px', borderRadius: 8,
            border: '1px solid rgba(0,229,255,0.5)',
            background: 'rgba(0,229,255,0.12)',
            color: 'var(--cyan)', fontSize: 13, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'Exo 2',
            transition: 'all 0.2s',
          }}>
            무료 시작
          </button>
        </Link>
      </div>
    </nav>
  );
}

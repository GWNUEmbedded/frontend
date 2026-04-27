import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// 홈 페이지 섹션들
import Hero from './components/Hero';
import GamerTypes from './components/GamerTypes';
import Features from './components/Features';
import CTABanner from './components/CTABanner';

// 개별 페이지들
import Analyze from './pages/Analyze';
import TypeExplorer from './pages/TypeExplorer';
import Ranking from './pages/Ranking';
import Guide from './pages/Guide';

function Home() {
  return (
    <>
      <Hero />
      <GamerTypes />
      <Features />
      <CTABanner />
    </>
  );
}

function Layout({ children }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Navbar />
      <div style={{ paddingTop: 72 }}>
        {children}
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/"        element={<Home />} />
          <Route path="/analyze" element={<Analyze />} />
          <Route path="/types"   element={<TypeExplorer />} />
          <Route path="/ranking" element={<Ranking />} />
          <Route path="/guide"   element={<Guide />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;

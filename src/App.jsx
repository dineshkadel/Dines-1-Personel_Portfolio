import { useEffect } from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/ui/ScrollToTop';
import CinematicLoader from './components/ui/CinematicLoader';

import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ContactPage from './pages/ContactPage';

function App() {
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    let tx = -500;
    let ty = -500;
    let x = -500;
    let y = -500;
    let r = 0;
    let tr = 0;
    let raf = 0;

    const tick = () => {
      const k = calm ? 1 : 0.16;
      x += (tx - x) * k;
      y += (ty - y) * k;
      r += (tr - r) * k;

      root.style.setProperty('--gx', `${x}px`);
      root.style.setProperty('--gy', `${y}px`);
      root.style.setProperty('--gr', `${r}px`);

      if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tr - r) > 0.3) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!r) {
        x = tx;
        y = ty;
      }
      tr = e.buttons ? 240 : 160;

      if (!calm) {
        document.querySelectorAll('.hero-btn').forEach((n) => {
          const q = n.getBoundingClientRect();
          const dx = e.clientX - q.left - q.width / 2;
          const dy = e.clientY - q.top - q.height / 2;
          const near = Math.hypot(dx, dy) < 110;
          n.style.setProperty('--tx', `${near ? dx * 0.18 : 0}px`);
          n.style.setProperty('--ty', `${near ? dy * 0.18 : 0}px`);
        });
      }

      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      tr = 0;
      document.querySelectorAll('.hero-btn').forEach((n) => {
        n.style.setProperty('--tx', '0px');
        n.style.setProperty('--ty', '0px');
      });
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="bg-bg text-text min-h-screen">
      <CinematicLoader />
      <div className="global-xray-grid" aria-hidden="true" />
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

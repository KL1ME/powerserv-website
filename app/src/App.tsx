import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import Navigation from './components/sections/Navigation';
import Hero from './components/sections/Hero';
import Sectors from './components/sections/Sectors';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import CTA from './components/sections/CTA';
import Footer from './components/sections/Footer';
import Team from './components/sections/Team';
import ProjectsPage from './pages/ProjectsPage';

function HomePage() {
  return (
    <>
      <Hero />
      <Sectors />
      <About />
      <Projects />
      <CTA />
    </>
  );
}

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    // The projects register uses the brand navy instead of near-black.
    document.documentElement.classList.toggle('theme-navy', pathname === '/projects');
  }, [pathname]);

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    return () => revealObserver.disconnect();
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/team" element={<Team />} />
          <Route path="/projects" element={<ProjectsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

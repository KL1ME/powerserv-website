import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const base = import.meta.env.BASE_URL;

/** Photos of the kinds of work in the register, shown one after another. */
const SLIDES = [
  'assets/hero/energy-substation.jpg',
  'assets/projects/project-building.jpg',
  'assets/hero/environment-wastewater.jpg',
  'assets/projects/project-infrastructure.jpg',
  'assets/hero/industry-pharma.jpg',
  'assets/projects/project-environmental.jpg',
].map((src) => `${base}${src}`);

const INTERVAL = 6000;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Full-bleed photos that cross-fade behind a page header, with a slow zoom.
 * Each photo is fetched only when it is next, and the rotation stops when the
 * visitor pauses it, prefers reduced motion or switches tab.
 */
export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(reducedMotion);
  // Slides shown so far; the photo after the furthest one is fetched ahead of time.
  const [furthest, setFurthest] = useState(0);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setIndex((i) => (i + 1) % SLIDES.length);
      setFurthest((f) => Math.min(f + 1, SLIDES.length - 1));
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <>
      <div className="projects-hero-photo" aria-hidden="true">
        {SLIDES.map((src, i) => (
          <div
            key={src}
            className={`projects-hero-slide${i === index ? ' is-active' : ''}${paused ? ' is-still' : ''}`}
            style={i <= furthest + 1 ? { backgroundImage: `url(${src})` } : undefined}
          />
        ))}
      </div>
      <button
        type="button"
        className="projects-hero-toggle"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play background photos' : 'Pause background photos'}
      >
        {paused ? <Play className="w-3.5 h-3.5" strokeWidth={1.8} /> : <Pause className="w-3.5 h-3.5" strokeWidth={1.8} />}
        <span className="projects-hero-dots" aria-hidden="true">
          {SLIDES.map((src, i) => (
            <i key={src} className={i === index ? 'is-on' : undefined} />
          ))}
        </span>
      </button>
    </>
  );
}

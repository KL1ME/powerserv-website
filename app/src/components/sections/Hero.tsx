import { useEffect, useState, type CSSProperties } from 'react';
import { ChevronRight } from 'lucide-react';
import { scrollToSection } from '@/lib/sectionNavigation';

const base = import.meta.env.BASE_URL;

/** How long each photo stays before the next one fades in. */
const SLIDE_MS = 6500;

const slides = [
  { label: 'Marine', image: `${base}assets/hero/marine-ship.jpg`, origin: '45% 55%', kb: 'kbIn' },
  { label: 'Ship systems', image: `${base}assets/hero/marine-engine-room.jpg`, origin: '35% 50%', kb: 'kbOut' },
  { label: 'Energy', image: `${base}assets/hero/energy-substation.jpg`, origin: '65% 45%', kb: 'kbIn' },
  { label: 'Industry', image: `${base}assets/hero/industry-pharma.jpg`, origin: '50% 50%', kb: 'kbOut' },
  { label: 'Environment', image: `${base}assets/hero/environment-wastewater.jpg`, origin: '50% 60%', kb: 'kbIn' },
] as { label: string; image: string; origin: string; kb: string; position?: string }[];

/*
 * Clients and partners, in the order they scroll by. Each file is the
 * client's own logo, recoloured to white on transparent so they sit evenly on
 * the dark hero. w/h are the PNG's pixel size, used to give every logo about
 * the same visual weight whatever its shape.
 */
const logos = [
  { name: 'METLEN', file: 'metlen', w: 505, h: 160 },
  { name: 'PPC', file: 'ppc', w: 392, h: 160 },
  { name: 'HEDNO', file: 'hedno', w: 317, h: 160 },
  { name: 'Siemens', file: 'siemens', w: 560, h: 90 },
  { name: 'DESFA', file: 'desfa', w: 160, h: 160 },
  { name: 'AECOM', file: 'aecom', w: 560, h: 127 },
  { name: 'AVAX', file: 'avax', w: 508, h: 105 },
  { name: 'SALFO', file: 'salfo', w: 560, h: 130 },
  { name: 'Pharmathen', file: 'pharmathen', w: 269, h: 34 },
  { name: 'Xanthis S.A.', file: 'p-xanthis', w: 560, h: 142 },
  { name: 'LDK Consultants', file: 'ldk', w: 142, h: 125 },
  { name: 'ENOIA', file: 'enoia', w: 179, h: 59 },
  { name: 'CORDIA', file: 'cordia', w: 245, h: 56 },
  { name: 'Redex', file: 'redex', w: 256, h: 155 },
  { name: 'Mesogeos', file: 'mesogeos', w: 545, h: 160 },
  { name: 'FARAN', file: 'faran', w: 130, h: 160 },
  { name: 'VERINSO', file: 'verinso', w: 560, h: 95 },
  { name: 'Vioti Pharmaceuticals', file: 'vioti', w: 323, h: 160 },
  { name: 'Viva.com', file: 'viva', w: 523, h: 160 },
  { name: 'Megatechnica', file: 'p-megatechnica', w: 384, h: 140 },
  { name: 'Museum of Cycladic Art', file: 'cycladic', w: 366, h: 160 },
  { name: 'Doukas School', file: 'doukas', w: 560, h: 127 },
  { name: 'ΤΕΤΡΑΣ', file: 'tetras', w: 441, h: 136 },
  { name: 'ahylo studio', file: 'ahylo', w: 390, h: 160 },
  { name: 'Exergia', file: 'exergia', w: 256, h: 79 },
  { name: 'I. Frantzis & Associates', file: 'frantzis', w: 435, h: 160 },
  { name: 'Pipeserv', file: 'pipeserv', w: 345, h: 104 },
  { name: 'Mallionda', file: 'mallionda', w: 381, h: 43 },
  { name: 'N&K Goliopoulos', file: 'goliopoulos', w: 444, h: 81 },
  { name: 'Vector', file: 'vector', w: 233, h: 89 },
  { name: 'FEAC Engineering', file: 'p-feac', w: 248, h: 160 },
  { name: 'Arletos', file: 'arletos', w: 560, h: 65 },
  { name: 'Promethan', file: 'promethan', w: 315, h: 160 },
  { name: 'Intricate', file: 'intricate', w: 560, h: 123 },
  { name: 'Studio 75 Architects', file: 'studio75', w: 98, h: 160 },
  { name: 'Labochem', file: 'labochem', w: 560, h: 132 },
  { name: 'IBLS', file: 'ibls', w: 560, h: 157 },
  { name: 'elin Techniki', file: 'elin', w: 133, h: 88 },
  { name: 'WATT', file: 'watt', w: 99, h: 30 },
  { name: 'PTB', file: 'ptb', w: 77, h: 50 },
  { name: 'Orminia', file: 'orminia', w: 240, h: 160 },
  { name: 'Pietris Group', file: 'pietris', w: 160, h: 160 },
  { name: 'Intercon', file: 'p-intercon', w: 129, h: 160 },
  { name: 'Studio265', file: 'studio265', w: 109, h: 128 },
  { name: 'W Real Estate', file: 'wreal', w: 176, h: 126 },
  { name: 'Afoi Kontodima', file: 'kontodima', w: 560, h: 152 },
  { name: 'Tsaprounis', file: 'p-tsaprounis', w: 215, h: 133 },
].map((logo) => {
  // Same area for every logo (wide ones get shorter, square ones taller),
  // within limits so none dominates.
  const aspect = logo.w / logo.h;
  let height = Math.min(42, Math.max(18, Math.sqrt(4000 / aspect)));
  if (height * aspect > 135) height = 135 / aspect;
  return {
    ...logo,
    image: `${base}assets/clients/${logo.file}.png`,
    width: Math.round(height * aspect),
    height: Math.round(height),
  };
});

// Enough copies that one half of the marquee is wider than a large screen.
const marqueeRow = Array.from({ length: Math.max(1, Math.ceil(12 / logos.length)) }, () => logos).flat();

export default function Hero() {
  const [{ index, prev }, setSlide] = useState({ index: 0, prev: -1 });

  const show = (next: number) =>
    setSlide((s) => (next === s.index ? s : { index: next, prev: s.index }));

  // Advance on a timer that restarts whenever the slide changes, so a manual
  // pick gets its full time on screen. Users who prefer reduced motion get
  // a still photo and can step through the slides themselves.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => show((index + 1) % slides.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index]);

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-media" aria-hidden="true">
        {slides.map((slide, i) => (
          <div
            key={slide.image}
            className={`hero-slide ${i === index ? 'is-active' : i === prev ? 'is-leaving' : ''}`}
            style={
              {
                backgroundImage: `url(${slide.image})`,
                backgroundPosition: slide.position ?? 'center',
                transformOrigin: slide.origin,
                '--kb': slide.kb,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="container-wide w-full pt-32 pb-10 md:pb-14">
        <h1 className="text-display max-w-[13ch] mb-6 animate-fade-in-up">
          Engineering for ships, energy and industry
        </h1>
        <p
          className="text-[17px] md:text-[19px] font-light text-[var(--ink-2)] max-w-[34ch] mb-9 animate-fade-in-up"
          style={{ animationDelay: '0.12s', animationFillMode: 'both' }}
        >
          Mechanical and electrical studies, design and supervision, from concept to commissioning.
        </p>
        <div
          className="flex flex-wrap items-center gap-3 animate-fade-in-up"
          style={{ animationDelay: '0.24s', animationFillMode: 'both' }}
        >
          <button type="button" onClick={() => scrollToSection('projects')} className="btn btn-md btn-primary">
            Our projects
            <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>

        <ol
          className="hero-progress mt-16 md:mt-24 grid grid-cols-5 gap-3 md:gap-5 max-w-[640px]"
          style={{ '--slide-ms': `${SLIDE_MS}ms` } as CSSProperties}
          aria-label="Photos"
        >
          {slides.map((slide, i) => (
            <li key={slide.label}>
              <button
                type="button"
                className={`w-full ${i < index ? 'is-done' : ''}`}
                aria-current={i === index}
                aria-label={`Show photo ${i + 1}: ${slide.label}`}
                onClick={() => show(i)}
              >
                <span className="bar">
                  <i key={i === index ? `run-${index}` : 'idle'} />
                </span>
                <span className="hidden sm:block text-[12px] md:text-[13px]">{slide.label}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-10 md:mt-12 pt-6 border-t border-[var(--rule)]">
          <p className="sr-only">Clients and partners</p>
          {/* Two identical halves scroll by exactly -50%, so the loop is seamless.
              Each half repeats the logos until it is wider than the screen. */}
          <div className="logo-marquee" style={{ '--marquee-s': `${marqueeRow.length * 3.5}s` } as CSSProperties}>
            <div className="logo-marquee-track">
              {[0, 1].map((half) => (
                <ul key={half} className="logo-marquee-group" aria-hidden={half === 1 || undefined}>
                  {marqueeRow.map((p, i) => (
                    <li key={`${p.name}-${i}`} className={`partner-logo${i >= logos.length ? ' is-repeat' : ''}`} title={p.name}>
                      <img
                        src={p.image}
                        alt={half === 0 && i < logos.length ? p.name : ''}
                        width={p.width}
                        height={p.height}
                        loading="lazy"
                        style={{ '--lw': p.width, '--lh': p.height } as CSSProperties}
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

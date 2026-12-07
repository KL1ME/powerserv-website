import { useEffect, useRef, useState } from 'react';

const base = import.meta.env.BASE_URL;

const sectors = [
  {
    name: 'Marine',
    line: 'Ballast water treatment retrofits and ship systems',
    image: `${base}assets/hero/marine-engine-room.jpg`,
    position: 'center',
  },
  {
    name: 'Energy',
    line: 'Substations, battery storage, biomass and power plants',
    image: `${base}assets/projects/project-energy.jpg`,
    position: 'center',
  },
  {
    name: 'Industry',
    line: 'Pharmaceutical plants, warehouses and process facilities',
    image: `${base}assets/projects/project-industrial.jpg`,
    position: 'center',
  },
  {
    name: 'Environment',
    line: 'Recycling facilities, landfills and wastewater plants',
    image: `${base}assets/projects/project-environmental.jpg`,
    position: 'center',
  },
];

/**
 * A tall section whose stage stays pinned while the page scrolls past it.
 * Scroll position picks the active sector; the photo cross-fades to match.
 */
export default function Sectors() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      if (travel <= 0) return;
      const progress = Math.min(Math.max(-rect.top / travel, 0), 0.9999);
      setActive(Math.floor(progress * sectors.length));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const travel = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((index + 0.5) / sectors.length) * travel, behavior: 'smooth' });
  };

  return (
    <section
      id="sectors"
      ref={sectionRef}
      className="chapters"
      style={{ height: `${(sectors.length + 0.5) * 100}svh` }}
      aria-labelledby="sectors-heading"
    >
      <div className="chapters-stage">
        {sectors.map((sector, i) => (
          <div
            key={sector.name}
            className={`chapter-media ${i === active ? 'is-active' : ''}`}
            style={{ backgroundImage: `url(${sector.image})`, backgroundPosition: sector.position }}
            aria-hidden="true"
          />
        ))}

        <div className="container-wide w-full pb-16 md:pb-24">
          <p className="text-label text-[var(--ink-3)] mb-5">What we engineer</p>
          <h2 id="sectors-heading" className="text-h1 max-w-[14ch] mb-10">
            From ships to substations
          </h2>
          <ol className="chapter-list max-w-[620px]">
            {sectors.map((sector, i) => (
              <li key={sector.name}>
                <button type="button" aria-current={i === active} onClick={() => goTo(i)}>
                  <span className="text-[15px]">{sector.name}</span>
                  <span className="text-[15px] md:text-[16px]">{sector.line}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { detailed } from '@/lib/projectCovers';
import { sectorColor, type Sector } from '@/data/sectors';

const base = import.meta.env.BASE_URL;

/** What each sector covers, in the order of the heading: from ships to substations and beyond. */
const SECTORS: { name: Sector; line: string; image: string }[] = [
  { name: 'Marine', line: 'Ballast water treatment retrofits and ship systems', image: 'assets/hero/marine-engine-room.jpg' },
  { name: 'Energy', line: 'Substations, battery storage, biomass and power plants', image: 'assets/projects/project-energy.jpg' },
  { name: 'Buildings', line: 'Residences, hotels, offices, schools and health centres', image: 'assets/projects/project-building.jpg' },
  { name: 'Industry', line: 'Pharmaceutical plants, warehouses and process facilities', image: 'assets/hero/industry-pharma.jpg' },
  { name: 'Infrastructure', line: 'Airports, fuel hydrant systems, pipelines and networks', image: 'assets/projects/project-infrastructure.jpg' },
  { name: 'Environment', line: 'Recycling facilities, landfills and wastewater plants', image: 'assets/projects/project-environmental.jpg' },
];

/** Projects with a page of their own: what the projects page shows for the sector. */
const count = (sector: Sector) => detailed.filter((p) => p.sector === sector).length;

/** The six sectors as photo panels; each opens the project register filtered to it, or the contact details. */
export default function Sectors() {
  return (
    <section id="sectors" className="section-padding" aria-labelledby="sectors-heading">
      <div className="container-wide">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end mb-12 md:mb-16">
          <div>
            <p className="text-label text-[var(--ink-3)] mb-5 reveal">What we engineer</p>
            <h2 id="sectors-heading" className="text-h1 max-w-[14ch] reveal">
              From ships to substations
            </h2>
          </div>
          <p className="text-body-lg text-[var(--ink-2)] max-w-[46ch] lg:justify-self-end reveal">
            Mechanical and electrical engineering across six sectors, from the first study to supervision on site.
          </p>
        </div>

        <ul className="sector-panels">
          {SECTORS.map((s) => {
            const n = count(s.name);
            const body: ReactNode = (
              <>
                <span className="sector-panel-img" style={{ backgroundImage: `url(${base}${s.image})` }} aria-hidden="true" />
                <span className="sector-panel-text">
                  <span className="sector-panel-name">{s.name}</span>
                  <span className="sector-panel-line">{s.line}</span>
                  <span className="sector-panel-more">
                    {n > 0 ? (
                      <>
                        <span className="tabular-nums">{n}</span> projects
                      </>
                    ) : (
                      `Ask about ${s.name.toLowerCase()} work`
                    )}
                    <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </span>
              </>
            );
            const style = { '--sector': sectorColor[s.name] } as CSSProperties;
            return (
              <li key={s.name} className="reveal">
                {n > 0 ? (
                  <Link to={`/projects?sector=${s.name}`} className="sector-panel" style={style}>
                    {body}
                  </Link>
                ) : (
                  // No projects in the register yet (marine work): point to the contact details instead.
                  <button
                    type="button"
                    className="sector-panel"
                    style={style}
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    {body}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

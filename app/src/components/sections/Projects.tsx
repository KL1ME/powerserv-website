import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects as register } from '@/data/projects';
import SectorTiles from './SectorTiles';
import { sectorColor, type Sector } from '@/data/sectors';

const abroad = register.filter((p) => p.country !== 'Greece');
const countriesAbroad = [...new Set(abroad.map((p) => p.country))];

type Project = {
  title: string;
  location: string;
  year: string;
  sector: Sector;
  scope: string;
  /** Shown only where the contract allows naming the client. */
  client?: string;
};

/*
 * Selected projects from the POWERSERV project register (01/12/2026).
 * Only projects whose contracts permit a public reference, or contain no
 * confidentiality or publicity clause, are listed. Texts describe the
 * contracted scope, not completion. Projects that need the client's written
 * consent (e.g. B020 / SALFO, Olympic Square / The Ellinikon) are left out.
 */
const projects: Project[] = [
  {
    title: 'Cumnija wastewater treatment plant upgrade',
    location: 'Malta',
    year: '2026',
    sector: 'Environment',
    scope:
      'Electrical detailed design: cable routing, earthing and lightning protection, lighting and power, calculations and construction drawings, with technical support during construction.',
    client: 'Mesogeios International S.A.',
  },
  {
    title: 'Recycling facility and engineered landfill',
    location: 'Blantyre, Malawi',
    year: '2026',
    sector: 'Environment',
    scope:
      'MEP design covering power distribution and MV networks, lighting, earthing, communications and surveillance, building services, fire protection, and dust and odour control.',
    client: 'I. Frantzis & Associates',
  },
  {
    title: 'Office building refurbishment',
    // The register flags the building's name and address as unconfirmed.
    location: 'Greece',
    year: '2026',
    sector: 'Buildings',
    scope:
      'Management of the mechanical installations for an eight-storey office building with four basements: site coordination, design compliance checks and schedule tracking.',
  },
  {
    title: 'Conversion of a building into offices',
    location: 'Nea Ionia, Athens',
    year: '2025',
    sector: 'Buildings',
    scope:
      'Mechanical engineering management for a five-storey building: coordination of installations, budget and schedule support, and review of documents, materials and crews.',
  },
  {
    title: 'Island residences and guest houses',
    location: 'Paros, Antiparos & Patmos',
    year: '2025–2026',
    sector: 'Buildings',
    scope:
      'MEP preliminary designs for eleven residences: water and drainage, heating, cooling and ventilation, lighting and power, active fire protection and energy performance (KENAK).',
    client: 'STUDIO 265',
  },
  {
    title: 'MEP studies and supervision',
    location: 'Lagoudi, South Pelion',
    year: '2026',
    sector: 'Buildings',
    scope: 'MEP studies and supervision supporting the building permit of a private development.',
    client: 'Pelion Developments S.A.',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="pb-28 md:pb-40" aria-labelledby="projects-heading">
      <div className="container-wide">
        <p className="text-label text-[var(--ink-3)] mb-6 reveal">Projects</p>
        <div className="flex flex-wrap items-end justify-between gap-8 mb-14 md:mb-20">
          <h2 id="projects-heading" className="text-h1 max-w-[16ch] reveal">
            Engineering work, in Greece and abroad
          </h2>
          <Link to="/projects" className="reveal btn btn-sm btn-outline-dark">
            Explore all {register.length} projects
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="grid gap-8 lg:gap-20 lg:grid-cols-[auto_minmax(0,1fr)] items-end mb-10 md:mb-12">
          <p className="text-display reveal">{register.length}</p>
          <p className="text-body-lg text-[var(--ink-2)] max-w-[52ch] reveal lg:pb-3">
            projects since {Math.min(...register.map((p) => p.year))}: {register.length - abroad.length} in Greece and{' '}
            {abroad.length} abroad, in {countriesAbroad.join(', ').replace(/, ([^,]*)$/, ' and $1')}.
          </p>
        </div>
        <div className="reveal mb-24 md:mb-32">
          <SectorTiles projects={register} linkTo={(s) => `/projects?sector=${s}`} />
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <h3 className="text-h2">Selected work</h3>
          <Link to="/projects" className="text-link text-[15px] text-[var(--ink-2)] hover:text-[var(--ink)]">
            All technical datasheets
          </Link>
        </div>
        <ol className="work-cards">
          {projects.map((project) => (
            <li
              key={project.title}
              className="work-card reveal"
              style={{ '--sector': sectorColor[project.sector] } as CSSProperties}
            >
              <p className="work-card-meta">
                <span className="inline-flex items-center gap-2">
                  <i style={{ background: sectorColor[project.sector] }} aria-hidden="true" />
                  {project.sector}
                </span>
                <span className="tabular-nums">{project.year}</span>
              </p>
              <h4 className="text-[20px] md:text-[22px] leading-[1.3] tracking-[-0.01em] text-[var(--ink)] mb-2">{project.title}</h4>
              <p className="text-[14px] text-[var(--ink-3)] mb-5">{project.location}</p>
              <p className="text-[15px] leading-[1.65] text-[var(--ink-2)]">{project.scope}</p>
              {project.client && (
                <p className="mt-auto pt-6 text-[13px] text-[var(--ink-3)]">
                  Client <span className="text-[var(--ink-2)] ml-2">{project.client}</span>
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

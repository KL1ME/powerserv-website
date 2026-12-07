import { useMemo, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SectorBar from '@/components/sections/SectorBar';
import { projects } from '@/data/projects';
import { disciplines, type Discipline, type Project } from '@/data/projectTypes';
import { sectorColor, sectors, type Sector } from '@/data/sectors';
import { placeLabel, plural } from '@/lib/projectPlaces';
import { scrollToHomeSection } from '@/lib/sectionNavigation';

const YEARS = [...new Set(projects.map((p) => p.year))].sort((a, b) => a - b);
const FIRST = YEARS[0];
const LAST = YEARS[YEARS.length - 1];
const ABROAD = [...new Set(projects.filter((p) => p.country !== 'Greece').map((p) => p.country))];
const DETAILED = projects.filter((p) => p.summary);
const SECTORS = sectors.filter((s) => projects.some((p) => p.sector === s));

/** Datasheets and register rows shown before "Show all". */
const SHEETS = 12;
const ROWS = 30;

function matches(project: Project, query: string) {
  if (!query) return true;
  const haystack = [
    project.title,
    project.location,
    project.place,
    project.region,
    project.country,
    project.summary,
    project.client,
    project.sector,
    String(project.year),
    ...project.specs,
    ...project.services,
    ...project.disciplines,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

/** Short codes for the discipline matrix, so a row of eight still fits on a phone. */
const CODE: Record<Discipline, string> = {
  Electrical: 'EL',
  Lighting: 'LT',
  HVAC: 'HV',
  'Plumbing & drainage': 'PD',
  'Fire protection': 'FP',
  'Energy performance': 'EP',
  Mechanical: 'ME',
  'Communications & security': 'CS',
};

function Datasheet({ project: p, index }: { project: Project; index: number }) {
  const has = new Set(p.disciplines);
  return (
    <article
      className="datasheet"
      aria-labelledby={`sheet-${p.id}`}
      style={{ '--sector': sectorColor[p.sector] } as CSSProperties}
    >
      <header className="datasheet-strip">
        <span className="tabular-nums">No. {String(index + 1).padStart(2, '0')}</span>
        <span className="tabular-nums">{p.year}</span>
        <span className="inline-flex items-center gap-2">
          <i className="w-2 h-2 rounded-[2px]" style={{ background: sectorColor[p.sector] }} aria-hidden="true" />
          {p.sector}
        </span>
      </header>

      <div className="datasheet-body">
        <div className="min-w-0">
          <h3 id={`sheet-${p.id}`} className="text-[21px] md:text-[25px] leading-[1.25] tracking-[-0.015em] text-[var(--ink)] max-w-[34ch]">
            {p.title}
          </h3>

          <p className="datasheet-label mt-7">Technical description</p>
          <p className="text-[16px] leading-[1.75] text-[var(--ink-2)] max-w-[64ch]">{p.summary}</p>

          {p.specs.length > 0 && (
            <ul className="datasheet-figures" aria-label="Key figures">
              {p.specs.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="datasheet-side">
          <dl className="datasheet-spec">
            <div>
              <dt>Scope</dt>
              <dd>{p.services.join(' · ')}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{placeLabel(p)}</dd>
            </div>
            {p.client && (
              <div>
                <dt>Client</dt>
                <dd>{p.client}</dd>
              </div>
            )}
          </dl>

          {p.disciplines.length > 0 && (
            <div className="mt-6">
              <p className="datasheet-label">Disciplines</p>
              <ul className="discipline-strip" aria-hidden="true">
                {disciplines.map((d) => (
                  <li key={d} className={has.has(d) ? 'is-on' : undefined} title={d}>
                    {CODE[d]}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[14px] leading-[1.55] text-[var(--ink)]">{p.disciplines.join(' · ')}</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [sector, setSector] = useState<Sector | null>(null);
  const [discipline, setDiscipline] = useState<Discipline | null>(null);
  const [allSheets, setAllSheets] = useState(false);
  const [allRows, setAllRows] = useState(false);

  const list = useMemo(() => {
    const q = query.trim();
    return projects.filter(
      (p) =>
        matches(p, q) &&
        (sector == null || p.sector === sector) &&
        (discipline == null || p.disciplines.includes(discipline))
    );
  }, [query, sector, discipline]);

  const sheets = list.filter((p) => p.summary);
  const rows = list.filter((p) => !p.summary);
  const filtered = list.length !== projects.length;

  const active: { label: string; clear: () => void }[] = [];
  if (query.trim()) active.push({ label: `“${query.trim()}”`, clear: () => setQuery('') });
  if (discipline) active.push({ label: discipline, clear: () => setDiscipline(null) });

  const clearAll = () => {
    setQuery('');
    setSector(null);
    setDiscipline(null);
  };

  return (
    <>
      {/* ===== Header ===== */}
      <section className="relative overflow-hidden pt-[104px] md:pt-[120px] pb-16 md:pb-20" aria-labelledby="projects-page-heading">
        <div className="projects-hero-grid" aria-hidden="true" />
        <div className="projects-hero-glow" aria-hidden="true" />
        <div className="container-wide relative">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[14px] text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors mb-10 md:mb-14"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
            Back to home
          </Link>

          <div className="grid gap-14 lg:gap-20 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] items-end">
            <div>
              <p className="text-label text-[var(--ink-3)] mb-6">
                Project register · {FIRST}–{LAST}
              </p>
              <h1 id="projects-page-heading" className="text-display mb-8">
                {projects.length} projects, with the engineering behind them
              </h1>
              <p className="text-body-lg text-[var(--ink-2)] max-w-[52ch]">
                Studies, design, supervision and project management for substations, plants, buildings, networks and
                landfills. Each datasheet sets out the technical scope, the disciplines involved and the key figures.
              </p>
            </div>

            <div>
              <dl className="hero-figures mb-10">
                <div>
                  <dt>Technical datasheets</dt>
                  <dd>{DETAILED.length}</dd>
                </div>
                <div>
                  <dt>Countries abroad</dt>
                  <dd>{ABROAD.length}</dd>
                </div>
                <div>
                  <dt>Projects in {LAST}</dt>
                  <dd>{projects.filter((p) => p.year === LAST).length}</dd>
                </div>
              </dl>
              <p className="text-[13px] text-[var(--ink-3)] mb-4">By sector · select one to filter</p>
              <SectorBar projects={projects} selected={sector} onSelect={setSector} />
            </div>
          </div>
        </div>
      </section>

      {/* ===== Filters ===== */}
      <div className="project-toolbar">
        <div className="container-wide flex flex-wrap items-center gap-x-6 gap-y-3 py-3">
          <label className="relative flex-1 min-w-[13rem] max-w-sm">
            <span className="sr-only">Search projects</span>
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--ink-3)]" strokeWidth={1.6} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: substation, Paros, 150 kV…"
              className="w-full bg-transparent border-0 outline-none py-2 pl-7 text-[15px] text-[var(--ink)] placeholder:text-[var(--ink-3)]"
            />
          </label>

          <div className="toolbar-chips" role="group" aria-label="Sector">
            {SECTORS.map((s) => (
              <button
                key={s}
                type="button"
                className="chip"
                aria-pressed={sector === s}
                onClick={() => setSector(sector === s ? null : s)}
              >
                <i className="w-2 h-2 rounded-[2px]" style={{ background: sectorColor[s] }} aria-hidden="true" />
                {s}
              </button>
            ))}
          </div>

          <label className="toolbar-select">
            <span className="sr-only">Discipline</span>
            <select value={discipline ?? ''} onChange={(e) => setDiscipline((e.target.value || null) as Discipline | null)}>
              <option value="">All disciplines</option>
              {disciplines.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-wrap items-center gap-2 ml-auto">
            {active.map((f) => (
              <button key={f.label} type="button" className="filter-pill" onClick={f.clear} aria-label={`Remove filter ${f.label}`}>
                {f.label}
                <X className="w-3 h-3" strokeWidth={2} />
              </button>
            ))}
            <p className="text-[13px] text-[var(--ink-3)] tabular-nums pl-1" aria-live="polite">
              {filtered ? `${list.length} of ${projects.length}` : `${projects.length} projects`}
            </p>
          </div>
        </div>
      </div>

      <div className="container-wide pb-24 md:pb-32">
        {list.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-h3 text-[var(--ink-2)] mb-4">No projects match these filters</p>
            <button type="button" onClick={clearAll} className="btn btn-sm btn-outline-dark">
              Clear filters
            </button>
          </div>
        )}

        {/* ===== Datasheets ===== */}
        {sheets.length > 0 && (
          <section className="pt-16 md:pt-20" aria-labelledby="datasheets-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
              <h2 id="datasheets-heading" className="text-h2">
                Technical datasheets
              </h2>
              <p className="text-[14px] text-[var(--ink-3)] tabular-nums">{plural(sheets.length, 'project')}</p>
            </div>
            <div className="datasheets">
              {(allSheets ? sheets : sheets.slice(0, SHEETS)).map((p) => (
                <Datasheet key={p.id} project={p} index={DETAILED.indexOf(p)} />
              ))}
            </div>
            {!allSheets && sheets.length > SHEETS && (
              <div className="pt-10 text-center">
                <button type="button" onClick={() => setAllSheets(true)} className="btn btn-md btn-outline-dark">
                  Show all {sheets.length} datasheets
                </button>
              </div>
            )}
          </section>
        )}

        {/* ===== The rest of the register ===== */}
        {rows.length > 0 && (
          <section className="pt-20 md:pt-28" aria-labelledby="register-heading">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-3">
              <h2 id="register-heading" className="text-h2">
                More from the register
              </h2>
              <p className="text-[14px] text-[var(--ink-3)] tabular-nums">{plural(rows.length, 'project')}</p>
            </div>
            <p className="text-[15px] text-[var(--ink-3)] max-w-[60ch] mb-8">
              The rest of the register, listed by title. Technical details for these projects are available on request.
            </p>
            <table className="register-table">
              <thead>
                <tr>
                  <th scope="col">Year</th>
                  <th scope="col">Project</th>
                  <th scope="col">Location</th>
                  <th scope="col">Sector</th>
                </tr>
              </thead>
              <tbody>
                {(allRows ? rows : rows.slice(0, ROWS)).map((p) => (
                  <tr key={p.id}>
                    <td className="tabular-nums">{p.year}</td>
                    <td>
                      {p.title}
                      {p.specs.length > 0 && <span className="register-spec">{p.specs.join(' · ')}</span>}
                    </td>
                    <td>{placeLabel(p)}</td>
                    <td>
                      <span className="inline-flex items-center gap-2">
                        <i className="w-2 h-2 rounded-[2px] shrink-0" style={{ background: sectorColor[p.sector] }} aria-hidden="true" />
                        {p.sector}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!allRows && rows.length > ROWS && (
              <div className="pt-10 text-center">
                <button type="button" onClick={() => setAllRows(true)} className="btn btn-md btn-outline-dark">
                  Show all {rows.length} projects
                </button>
              </div>
            )}
          </section>
        )}

        <div className="mt-24 border-t border-[var(--rule)] pt-12 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] items-end">
          <div>
            <h2 className="text-h2 mb-4 max-w-[18ch]">Need a reference for your project?</h2>
            <p className="text-body-lg text-[var(--ink-2)] max-w-[48ch]">
              We can share details and contacts where our clients allow it.
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollToHomeSection('contact', location.pathname, navigate)}
            className="btn btn-lg btn-primary justify-self-start"
          >
            Ask for references
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </>
  );
}

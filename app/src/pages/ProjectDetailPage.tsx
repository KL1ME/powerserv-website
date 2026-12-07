import { useEffect, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ProjectCard from '@/components/sections/ProjectCard';
import { disciplines } from '@/data/projectTypes';
import { sectorColor } from '@/data/sectors';
import { coverFor, detailed, findProject, projectPath } from '@/lib/projectCovers';
import { placeLabel } from '@/lib/projectPlaces';

const SITE_TITLE = document.title;

export default function ProjectDetailPage() {
  const { id } = useParams();
  const p = findProject(id);

  useEffect(() => {
    document.title = p ? `${p.title} | PowerServ` : SITE_TITLE;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [p]);

  if (!p) {
    return (
      <section className="container-wide pt-40 pb-32 min-h-[70vh]">
        <p className="text-label text-[var(--ink-3)] mb-6">Projects</p>
        <h1 className="text-h1 mb-8">This project could not be found</h1>
        <Link to="/projects" className="btn btn-md btn-outline-dark">
          <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
          All projects
        </Link>
      </section>
    );
  }

  const cover = coverFor(p);
  const at = detailed.indexOf(p);
  const prev = detailed[(at - 1 + detailed.length) % detailed.length];
  const next = detailed[(at + 1) % detailed.length];
  const related = detailed.filter((q) => q.sector === p.sector && q !== p).slice(0, 3);
  const involved = new Set(p.disciplines);

  const facts: [string, string][] = [
    ...(p.client ? ([['Client', p.client]] as [string, string][]) : []),
    // Without a town or region the place is just the country: list it once.
    ...(placeLabel(p) !== p.country ? ([['Location', placeLabel(p)]] as [string, string][]) : []),
    ['Country', p.country],
    ['Sector', p.sector],
    ['Year', String(p.year)],
    ['Services', p.services.join(' · ')],
  ];

  return (
    <article style={{ '--sector': sectorColor[p.sector] } as CSSProperties} aria-labelledby="project-title">
      {/* ===== Header: image, title, place ===== */}
      <header className="pd-hero">
        <img className={`pd-hero-img ${cover.className}`} src={cover.src} alt="" />
        <div className="container-wide relative w-full flex flex-col">
          <nav aria-label="Breadcrumb" className="mb-auto">
            <ol className="flex flex-wrap items-center gap-2 text-[14px] text-[var(--ink-2)]">
              <li>
                <Link to="/projects" className="inline-flex items-center gap-2 hover:text-[var(--ink)] transition-colors">
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.6} />
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={`/projects?sector=${p.sector}`} className="hover:text-[var(--ink)] transition-colors">
                  {p.sector}
                </Link>
              </li>
            </ol>
          </nav>

          <div className="pt-24">
            <p className="pd-sector">
              {p.sector} <span aria-hidden="true">·</span> <span className="tabular-nums">{p.year}</span>
            </p>
            <h1 id="project-title" className="text-h1 max-w-[22ch] mb-5">
              {p.title}
            </h1>
            <p className="text-body-lg text-[var(--ink-2)]">{placeLabel(p)}</p>
          </div>
        </div>
        {cover.representative && <p className="pd-hero-caption">Representative image of {p.sector.toLowerCase()} work</p>}
      </header>

      <div className="container-wide pb-24 md:pb-32">
        {/* ===== Key facts ===== */}
        <dl className="pd-facts">
          {facts.map(([label, value], i) => (
            // An odd count leaves a gap at the end of the grid: the last fact fills it.
            <div key={label} className={i === facts.length - 1 && facts.length % 2 ? 'is-wide' : undefined}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {/* ===== Description and figures ===== */}
        <section className="pd-block" aria-labelledby="pd-description">
          <h2 id="pd-description" className="pd-label">
            Description
          </h2>
          <div>
            <p className="pd-lead">{p.summary}</p>
            {p.specs.length > 0 && (
              <ul className="pd-figures" aria-label="Key figures">
                {p.specs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* ===== Disciplines ===== */}
        {p.disciplines.length > 0 && (
          <section className="pd-block" aria-labelledby="pd-disciplines">
            <h2 id="pd-disciplines" className="pd-label">
              Engineering disciplines
            </h2>
            <ul className="pd-disciplines">
              {disciplines.map((d) => (
                <li key={d} className={involved.has(d) ? 'is-on' : undefined}>
                  <span className="pd-check" aria-hidden="true">
                    {involved.has(d) && <Check className="w-3.5 h-3.5" strokeWidth={2.2} />}
                  </span>
                  {d}
                  {!involved.has(d) && <span className="sr-only"> (not part of this project)</span>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ===== Previous / next ===== */}
        <nav className="pd-pager" aria-label="More projects">
          <Link to={projectPath(prev)}>
            <span className="pd-pager-dir">
              <ArrowLeft className="w-4 h-4" strokeWidth={1.6} /> Previous project
            </span>
            <span className="pd-pager-title">{prev.title}</span>
          </Link>
          <Link to={projectPath(next)} className="text-right">
            <span className="pd-pager-dir justify-end">
              Next project <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </span>
            <span className="pd-pager-title">{next.title}</span>
          </Link>
        </nav>

        {/* ===== Related ===== */}
        {related.length > 0 && (
          <section className="pt-20 md:pt-28" aria-labelledby="pd-related">
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
              <h2 id="pd-related" className="text-h2">
                More {p.sector.toLowerCase()} projects
              </h2>
              <Link to={`/projects?sector=${p.sector}`} className="text-link text-[15px] text-[var(--ink-2)] hover:text-[var(--ink)]">
                All {p.sector.toLowerCase()} projects
              </Link>
            </div>
            <div className="project-cards">
              {related.map((q) => (
                <ProjectCard key={q.id} project={q} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

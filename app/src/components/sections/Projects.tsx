import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects as register } from '@/data/projects';
import { detailed } from '@/lib/projectCovers';
import ProjectCard from './ProjectCard';

const abroad = register.filter((p) => p.country !== 'Greece');
const countriesAbroad = [...new Set(abroad.map((p) => p.country))];

/*
 * Selected projects from the POWERSERV project register (01/12/2026), shown
 * with the same cards as the projects page and opening the same pages. Only
 * projects whose contracts permit a public reference, or contain no
 * confidentiality or publicity clause, are listed. Projects that need the
 * client's written consent (e.g. B020 / SALFO, Olympic Square / The Ellinikon)
 * are left out.
 */
// Five sectors, ordered so that no two cards show the same photo.
const SELECTED = ['P005', 'P003', 'P031', 'P006', 'P001', 'P038'];
const selected = SELECTED.map((id) => detailed.find((p) => p.id === id)).filter((p) => p != null);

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
            Explore our projects
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="grid gap-8 lg:gap-20 lg:grid-cols-[auto_minmax(0,1fr)] items-end mb-24 md:mb-32">
          <p className="text-display reveal">{register.length}</p>
          <p className="text-body-lg text-[var(--ink-2)] max-w-[52ch] reveal lg:pb-3">
            projects since {Math.min(...register.map((p) => p.year))}: {register.length - abroad.length} in Greece and{' '}
            {abroad.length} abroad, in {countriesAbroad.join(', ').replace(/, ([^,]*)$/, ' and $1')}.
          </p>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <h3 className="text-h2">Selected work</h3>
          <Link to="/projects" className="text-link text-[15px] text-[var(--ink-2)] hover:text-[var(--ink)]">
            All projects
          </Link>
        </div>
        <div className="project-cards">
          {selected.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

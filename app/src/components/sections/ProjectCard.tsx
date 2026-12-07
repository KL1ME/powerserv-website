import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '@/data/projectTypes';
import { sectorColor } from '@/data/sectors';
import { coverFor, projectPath } from '@/lib/projectCovers';
import { placeLabel } from '@/lib/projectPlaces';

/** A project in a grid: image, sector, title and place; opens the project's page. */
export default function ProjectCard({ project: p }: { project: Project }) {
  const cover = coverFor(p);
  return (
    <Link to={projectPath(p)} className="project-card" style={{ '--sector': sectorColor[p.sector] } as CSSProperties}>
      <span className="project-card-media">
        <img src={cover.src} className={cover.className || undefined} alt="" loading="lazy" decoding="async" />
      </span>
      <span className="project-card-body">
        <span className="project-card-meta">
          <span className="project-card-sector">{p.sector}</span>
          <span className="tabular-nums">{p.year}</span>
        </span>
        <span className="project-card-title">{p.title}</span>
        <span className="project-card-place">{placeLabel(p)}</span>
        <span className="project-card-more">
          View project
          <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

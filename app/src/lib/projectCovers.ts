import type { Project } from '@/data/projectTypes';
import { projects } from '@/data/projects';
import type { Sector } from '@/data/sectors';

const base = import.meta.env.BASE_URL;

/**
 * Images of each sector's kind of work, under public/assets/covers/.
 * They stand in for a project until the company supplies its own photo
 * (Project.image); a detail page labels them as representative.
 */
const POOL: Record<Sector, string[]> = {
  Buildings: ['buildings-1', 'buildings-2'],
  Energy: ['energy-1', 'energy-2'],
  Industry: ['industry-1', 'industry-2'],
  Infrastructure: ['infrastructure-1'],
  Environment: ['environment-1', 'environment-2'],
  Marine: ['marine-1'],
};

/** Projects with a full write-up: the ones that get a card and a page of their own. */
export const detailed = projects.filter((p) => p.summary);

/** Link to a project's page. */
export const projectPath = (p: Project) => `/projects/${p.id.toLowerCase()}`;

/** The project with this page id, if it has a page. */
export const findProject = (id: string | undefined) => detailed.find((p) => p.id.toLowerCase() === id?.toLowerCase());

/** How a repeated sector image is shown, so neighbours sharing one do not look identical. */
const VARIANT = ['', 'cover-flip', 'cover-crop'] as const;

/**
 * The image for a project: its own photo if there is one, otherwise its
 * sector's, alternating between neighbours and mirrored or cropped on repeats.
 */
export function coverFor(p: Project): { src: string; representative: boolean; className: string } {
  if (p.image) return { src: `${base}${p.image}`, representative: false, className: '' };
  const pool = POOL[p.sector];
  const nth = Math.max(detailed.filter((q) => q.sector === p.sector).indexOf(p), 0);
  return {
    src: `${base}assets/covers/${pool[nth % pool.length]}.jpg`,
    representative: true,
    className: VARIANT[Math.floor(nth / pool.length) % VARIANT.length],
  };
}

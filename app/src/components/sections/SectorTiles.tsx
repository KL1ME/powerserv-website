import type { Project } from '@/data/projectTypes';
import { sectorColor, sectors, type Sector } from '@/data/sectors';

const base = import.meta.env.BASE_URL;

/** Photo per sector. These show the kind of work, not a specific project. */
const image: Record<Sector, string> = {
  Buildings: 'buildings',
  Energy: 'energy',
  Industry: 'industry',
  Infrastructure: 'infrastructure',
  Environment: 'environment',
  Marine: 'marine',
};

type Props = {
  projects: Project[];
  selected: Sector | null;
  onSelect: (sector: Sector | null) => void;
};

/** One photo tile per sector with its project count; selecting one filters the projects. */
export default function SectorTiles({ projects, selected, onSelect }: Props) {
  const tiles = sectors
    .map((sector) => ({ sector, count: projects.filter((p) => p.sector === sector).length }))
    .filter((t) => t.count > 0);

  return (
    <ul className="sector-tiles" aria-label="Projects by sector">
      {tiles.map(({ sector, count }) => {
        const body = (
          <>
            <span className="sector-tile-img" style={{ backgroundImage: `url(${base}assets/sectors/${image[sector]}.jpg)` }} aria-hidden="true" />
            <span className="sector-tile-text">
              <span className="sector-tile-count tabular-nums">{count}</span>
              <span className="sector-tile-name">
                <i style={{ background: sectorColor[sector] }} aria-hidden="true" />
                {sector}
              </span>
            </span>
          </>
        );
        const dimmed = selected != null && selected !== sector;
        const className = `sector-tile${selected === sector ? ' is-selected' : ''}${dimmed ? ' is-dimmed' : ''}`;
        const label = `${sector}: ${count} projects`;
        return (
          <li key={sector}>
            <button
              type="button"
              className={className}
              aria-label={label}
              aria-pressed={selected === sector}
              onClick={() => onSelect(selected === sector ? null : sector)}
            >
              {body}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

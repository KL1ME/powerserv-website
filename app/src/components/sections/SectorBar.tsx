import type { Project } from '@/data/projectTypes';
import { sectorColor, sectors, type Sector } from '@/data/sectors';

type Props = {
  projects: Project[];
  selected?: Sector | null;
  onSelect?: (sector: Sector | null) => void;
};

/** One whole split into sectors: a tall segmented bar with its legend. */
export default function SectorBar({ projects, selected = null, onSelect }: Props) {
  const total = projects.length;
  const parts = sectors
    .map((sector) => ({ sector, count: projects.filter((p) => p.sector === sector).length }))
    .filter((p) => p.count > 0);
  const share = (n: number) => `${Math.round((n / Math.max(total, 1)) * 100)}%`;
  const toggle = (s: Sector) => onSelect?.(selected === s ? null : s);
  const Tag = onSelect ? 'button' : 'div';

  return (
    <div>
      <div className="sector-bar" role={onSelect ? 'group' : 'img'} aria-label={`Projects by sector, ${total} in all`}>
        {parts.map(({ sector, count }) => (
          <Tag
            key={sector}
            {...(onSelect ? { type: 'button' as const, onClick: () => toggle(sector), 'aria-pressed': selected === sector } : {})}
            className={`sector-bar-part${selected && selected !== sector ? ' is-dimmed' : ''}`}
            style={{ flexGrow: count, background: sectorColor[sector] }}
            aria-label={`${sector}: ${count} projects, ${share(count)}`}
            title={`${sector} · ${count} · ${share(count)}`}
          >
            {count / Math.max(total, 1) >= 0.09 && <span>{share(count)}</span>}
          </Tag>
        ))}
      </div>
      <ul className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1">
        {parts.map(({ sector, count }) => (
          <li key={sector}>
            <Tag
              {...(onSelect ? { type: 'button' as const, onClick: () => toggle(sector), 'aria-pressed': selected === sector } : {})}
              className={`legend-item${selected && selected !== sector ? ' is-dimmed' : ''}`}
            >
              <span className="w-2.5 h-2.5 rounded-[3px] shrink-0" style={{ background: sectorColor[sector] }} aria-hidden="true" />
              <span className="text-[var(--ink-2)]">{sector}</span>
              <span className="ml-auto text-[var(--ink-3)] tabular-nums">{count}</span>
            </Tag>
          </li>
        ))}
      </ul>
    </div>
  );
}

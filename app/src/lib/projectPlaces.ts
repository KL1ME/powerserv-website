import type { Project } from '@/data/projectTypes';

/** Where a project is, written for a reader: "Kallithea, Attica" or "Blantyre, Malawi". */
export function placeLabel(p: Project) {
  if (p.country !== 'Greece') return p.location && p.location !== p.country ? `${p.location}, ${p.country}` : p.country;
  if (p.location && p.region && !p.location.includes(p.region)) return `${p.location}, ${p.region}`;
  return p.location ?? p.region ?? 'Greece';
}

export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export const sectors = ['Buildings', 'Energy', 'Industry', 'Infrastructure', 'Environment', 'Marine'] as const;

export type Sector = (typeof sectors)[number];

/**
 * One colour per sector, used by the charts and list markers.
 * Dark-mode categorical steps, in this order, validated against #05080D, checked by eye on the navy #0A1E32
 * (lightness band, chroma, adjacent CVD ΔE ≥ 12.8, contrast ≥ 3:1).
 * Map dots do not use these: a dot is a place, not a sector.
 */
export const sectorColor: Record<Sector, string> = {
  Buildings: '#338ced',
  Energy: '#d28e05',
  Industry: '#9887ef',
  Infrastructure: '#e76624',
  Environment: '#00a888',
  Marine: '#e24d8b',
};

import type { Sector } from './sectors';

export type Project = {
  id: string;
  title: string;
  /** Town, island or area; null when the register does not say. */
  location: string | null;
  /** Greek administrative region, or the country for work abroad. */
  region: string | null;
  /** Wider place shared by nearby locations (e.g. all of Athens). */
  place?: string;
  country: string;
  lat: number | null;
  lon: number | null;
  sector: Sector;
  services: string[];
  summary: string;
  /** Technical facts stated in the contract or register (kV, m², storeys…). */
  specs: string[];
  year: number;
  /** Set only where the contract allows naming the client. */
  client?: string;
  /** Engineering disciplines named in the register or the contract. */
  disciplines: Discipline[];
  /** The project's own photo or logo, relative to public/ (e.g. "assets/projects/p003.jpg"). */
  image?: string;
};

/** The engineering disciplines a project can cover, in datasheet order. */
export const disciplines = [
  'Electrical',
  'Lighting',
  'HVAC',
  'Plumbing & drainage',
  'Fire protection',
  'Energy performance',
  'Mechanical',
  'Communications & security',
] as const;

export type Discipline = (typeof disciplines)[number];


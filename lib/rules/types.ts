// Shared types for the calculator rules engine.
// Every rules file exports `meta` so the website can show the
// rules version, the date it was last checked, and the official source.
export type RuleMeta = {
  id: string;
  title: string;
  version: string;
  lastVerified: string; // ISO date the rules were last checked against the official source
  sources: { label: string; href: string }[];
  notes?: string[];
};

export type Line = { label: string; points: number; max?: number; note?: string };
export type Section = { title: string; lines: Line[]; subtotal: number; max: number };

import type { AppData, BandColour } from './types';

export function sameBandSelection(left: string[] = [], right: string[] = []): boolean {
  const leftSet = new Set(left);
  const rightSet = new Set(right);
  return leftSet.size === rightSet.size && [...leftSet].every((id) => rightSet.has(id));
}

export function bandStrength(ids: string[] | undefined, palette: BandColour[]): number {
  if (!ids?.length) return 0;
  const selected = new Set(ids);
  return palette.reduce((strength, band, index) => strength + (selected.has(band.id) ? index + 1 : 0), 0);
}

export function reorderBandColours(bands: BandColour[], bandId: string, targetBandId: string): BandColour[] {
  const from = bands.findIndex((band) => band.id === bandId);
  const to = bands.findIndex((band) => band.id === targetBandId);
  if (from < 0 || to < 0 || from === to) return bands;
  const next = [...bands];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

export function archiveBandColour(data: AppData, bandId: string): AppData {
  return { ...data, bandColours: data.bandColours.map((band) => band.id === bandId ? { ...band, archived: true } : band) };
}

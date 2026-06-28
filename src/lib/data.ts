import ipoData from '../../data/ipos.json';
import { IPO, IPOData } from './types';

const data = ipoData as unknown as IPOData;

export function getAllIPOs(): IPO[] {
  return data.ipos;
}

export function getIPOBySlug(slug: string): IPO | undefined {
  return data.ipos.find((ipo) => ipo.slug === slug);
}

export function getIPOsByStatus(status: string): IPO[] {
  if (status === 'all') return data.ipos;
  return data.ipos.filter((ipo) => ipo.status === status);
}

export function getLastUpdated(): string {
  return data.lastUpdated;
}

export function getRefreshInterval(): number {
  return data.refreshInterval || 24;
}

export function getSectors(): string[] {
  const sectors = new Set(data.ipos.map((ipo) => ipo.sector));
  return Array.from(sectors).sort();
}

export function getYears(): string[] {
  const years = new Set(
    data.ipos.map((ipo) => new Date(ipo.openDate).getFullYear().toString())
  );
  return Array.from(years).sort().reverse();
}

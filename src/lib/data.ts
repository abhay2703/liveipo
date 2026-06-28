import fs from 'fs';
import path from 'path';
import { IPO, IPOData } from './types';

const DATA_PATH = path.join(process.cwd(), 'data', 'ipos.json');

function loadData(): IPOData {
  const raw = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

export function getAllIPOs(): IPO[] {
  return loadData().ipos;
}

export function getIPOBySlug(slug: string): IPO | undefined {
  return getAllIPOs().find((ipo) => ipo.slug === slug);
}

export function getIPOsByStatus(status: string): IPO[] {
  if (status === 'all') return getAllIPOs();
  return getAllIPOs().filter((ipo) => ipo.status === status);
}

export function getLastUpdated(): string {
  return loadData().lastUpdated;
}

export function getRefreshInterval(): number {
  return loadData().refreshInterval || 24;
}

export function getSectors(): string[] {
  const sectors = new Set(getAllIPOs().map((ipo) => ipo.sector));
  return Array.from(sectors).sort();
}

export function getYears(): string[] {
  const years = new Set(
    getAllIPOs().map((ipo) => new Date(ipo.openDate).getFullYear().toString())
  );
  return Array.from(years).sort().reverse();
}

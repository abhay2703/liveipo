export type IPOStatus = 'upcoming' | 'open' | 'closed' | 'listed';
export type IPOType = 'Mainboard' | 'SME';
export type Exchange = 'NSE' | 'BSE';

export interface IPO {
  id: string;
  slug: string;
  companyName: string;
  logo?: string;
  status: IPOStatus;
  priceBand: { min: number; max: number };
  lotSize: number;
  issueSize: string;
  faceValue: number;
  openDate: string;
  closeDate: string;
  listingDate?: string;
  listingPrice?: number;
  exchange: Exchange[];
  sector: string;
  type: IPOType;
  registrar?: string;
  gmp?: number;
  leadManagers: string[];
  description?: string;
  objective?: string;
  promoterHolding?: string;
  website?: string;
}

export interface IPOData {
  ipos: IPO[];
  lastUpdated: string;
  refreshInterval: number;
}

'use client';

import { useState, useMemo } from 'react';
import { IPO, IPOStatus, IPOType, Exchange } from '@/lib/types';
import IPOCard from './IPOCard';
import IPOTable from './IPOTable';

interface IPOListProps {
  ipos: IPO[];
  sectors: string[];
  years: string[];
}

export default function IPOList({ ipos, sectors, years }: IPOListProps) {
  const [view, setView] = useState<'table' | 'card'>('table');
  const [status, setStatus] = useState<IPOStatus | 'all'>('all');
  const [sector, setSector] = useState('all');
  const [exchange, setExchange] = useState('all');
  const [year, setYear] = useState('all');
  const [type, setType] = useState<IPOType | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return ipos.filter((ipo) => {
      if (status !== 'all' && ipo.status !== status) return false;
      if (sector !== 'all' && ipo.sector !== sector) return false;
      if (exchange !== 'all' && !ipo.exchange.includes(exchange as Exchange))
        return false;
      if (
        year !== 'all' &&
        new Date(ipo.openDate).getFullYear().toString() !== year
      )
        return false;
      if (type !== 'all' && ipo.type !== type) return false;
      if (
        search &&
        !ipo.companyName.toLowerCase().includes(search.toLowerCase()) &&
        !ipo.sector.toLowerCase().includes(search.toLowerCase())
      )
        return false;
      return true;
    });
  }, [ipos, status, sector, exchange, year, type, search]);

  const clearFilters = () => {
    setStatus('all');
    setSector('all');
    setExchange('all');
    setYear('all');
    setType('all');
    setSearch('');
  };

  const hasActiveFilters =
    status !== 'all' ||
    sector !== 'all' ||
    exchange !== 'all' ||
    year !== 'all' ||
    type !== 'all' ||
    search !== '';

  return (
    <div>
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex flex-col gap-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search by company name or sector..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm outline-none"
              />
            </div>
            <div className="flex border border-gray-300 rounded-lg overflow-hidden flex-shrink-0">
              <button
                onClick={() => setView('table')}
                className={`px-3 py-2 ${
                  view === 'table'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
                title="Table view"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18M3 6h18M3 18h18" />
                </svg>
              </button>
              <button
                onClick={() => setView('card')}
                className={`px-3 py-2 border-l border-gray-300 ${
                  view === 'card'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
                title="Card view"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as IPOStatus | 'all')}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="upcoming">Upcoming</option>
              <option value="closed">Closed</option>
              <option value="listed">Listed</option>
            </select>

            <select
              value={type}
              onChange={(e) => setType(e.target.value as IPOType | 'all')}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
              <option value="all">All Types</option>
              <option value="Mainboard">Mainboard</option>
              <option value="SME">SME</option>
            </select>

            <select
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
              <option value="all">All Sectors</option>
              {sectors.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <select
              value={exchange}
              onChange={(e) => setExchange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
              <option value="all">All Exchanges</option>
              <option value="NSE">NSE</option>
              <option value="BSE">BSE</option>
            </select>

            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
            >
              <option value="all">All Years</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg font-medium"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <svg
            className="w-12 h-12 text-gray-300 mx-auto mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <p className="text-gray-500 text-lg mb-2">No IPOs found</p>
          <p className="text-gray-400 text-sm mb-4">
            Try adjusting your search or filter criteria
          </p>
          <button
            onClick={clearFilters}
            className="text-blue-600 hover:underline text-sm font-medium"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500 mb-4">
            Showing {filtered.length} of {ipos.length} IPOs
          </p>
          {view === 'table' ? (
            <IPOTable ipos={filtered} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((ipo) => (
                <IPOCard key={ipo.id} ipo={ipo} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

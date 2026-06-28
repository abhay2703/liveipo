import Link from 'next/link';
import { IPO } from '@/lib/types';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDateShort } from '@/lib/utils';

export default function IPOCard({ ipo }: { ipo: IPO }) {
  const listingGain =
    ipo.listingPrice && ipo.priceBand.max
      ? ((ipo.listingPrice - ipo.priceBand.max) / ipo.priceBand.max) * 100
      : null;

  const gmpPercent =
    ipo.gmp != null && ipo.priceBand.max
      ? (ipo.gmp / ipo.priceBand.max) * 100
      : null;

  return (
    <Link href={`/ipo/${ipo.slug}`}>
      <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-blue-200 transition-all h-full">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center flex-shrink-0">
              <span className="text-blue-600 font-semibold text-sm">
                {ipo.companyName.charAt(0)}
              </span>
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 text-sm truncate">
                {ipo.companyName}
              </h3>
              <p className="text-xs text-gray-500">{ipo.sector}</p>
            </div>
          </div>
          <StatusBadge status={ipo.status} />
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <div>
            <p className="text-xs text-gray-500">Price Band</p>
            <p className="text-sm font-medium text-gray-900">
              {formatCurrency(ipo.priceBand.min)} - {formatCurrency(ipo.priceBand.max)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">GMP</p>
            {ipo.gmp != null ? (
              <p
                className={`text-sm font-medium ${
                  ipo.gmp > 0
                    ? 'text-emerald-600'
                    : ipo.gmp < 0
                    ? 'text-red-600'
                    : 'text-gray-500'
                }`}
              >
                {ipo.gmp > 0 ? '+' : ''}
                {formatCurrency(ipo.gmp)}
                {gmpPercent !== null && (
                  <span className="text-xs ml-0.5 opacity-75">
                    ({gmpPercent > 0 ? '+' : ''}
                    {gmpPercent.toFixed(0)}%)
                  </span>
                )}
              </p>
            ) : (
              <p className="text-sm text-gray-400">-</p>
            )}
          </div>
          <div>
            <p className="text-xs text-gray-500">Lot Size</p>
            <p className="text-sm font-medium text-gray-900">{ipo.lotSize} Shares</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">
              {ipo.status === 'listed' && ipo.listingPrice ? 'Listing Price' : 'Issue Size'}
            </p>
            <p className="text-sm font-medium text-gray-900">
              {ipo.status === 'listed' && ipo.listingPrice ? (
                <span className="flex items-center gap-1">
                  {formatCurrency(ipo.listingPrice)}
                  {listingGain !== null && (
                    <span
                      className={`text-xs ${listingGain >= 0 ? 'text-emerald-600' : 'text-red-600'}`}
                    >
                      ({listingGain >= 0 ? '+' : ''}{listingGain.toFixed(1)}%)
                    </span>
                  )}
                </span>
              ) : (
                ipo.issueSize
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span>Open: {formatDateShort(ipo.openDate)}</span>
            <span>Close: {formatDateShort(ipo.closeDate)}</span>
          </div>
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded ${
              ipo.type === 'Mainboard'
                ? 'bg-purple-50 text-purple-700'
                : 'bg-orange-50 text-orange-700'
            }`}
          >
            {ipo.type}
          </span>
        </div>
      </div>
    </Link>
  );
}

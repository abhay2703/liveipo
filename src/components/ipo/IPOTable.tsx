'use client';

import { useRouter } from 'next/navigation';
import { IPO } from '@/lib/types';
import StatusBadge from './StatusBadge';
import { formatCurrency, formatDateShort } from '@/lib/utils';

export default function IPOTable({ ipos }: { ipos: IPO[] }) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700 whitespace-nowrap">Company</th>
              <th className="text-left py-3 px-3 font-semibold text-gray-700 whitespace-nowrap">Status</th>
              <th className="text-right py-3 px-3 font-semibold text-gray-700 whitespace-nowrap">Price Band</th>
              <th className="text-right py-3 px-3 font-semibold text-gray-700 whitespace-nowrap">GMP</th>
              <th className="text-right py-3 px-3 font-semibold text-gray-700 whitespace-nowrap">Lot Size</th>
              <th className="text-right py-3 px-3 font-semibold text-gray-700 whitespace-nowrap">Issue Size</th>
              <th className="text-center py-3 px-3 font-semibold text-gray-700 whitespace-nowrap">Open</th>
              <th className="text-center py-3 px-3 font-semibold text-gray-700 whitespace-nowrap">Close</th>
              <th className="text-center py-3 px-3 font-semibold text-gray-700 whitespace-nowrap">Type</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {ipos.map((ipo) => {
              const gmpPercent =
                ipo.gmp != null && ipo.priceBand.max
                  ? (ipo.gmp / ipo.priceBand.max) * 100
                  : null;

              return (
                <tr
                  key={ipo.id}
                  onClick={() => router.push(`/ipo/${ipo.slug}`)}
                  className="hover:bg-blue-50/50 cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5 min-w-[180px]">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-600 font-semibold text-xs">
                          {ipo.companyName.charAt(0)}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 truncate">
                          {ipo.companyName}
                        </p>
                        <p className="text-xs text-gray-500">{ipo.sector}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <StatusBadge status={ipo.status} />
                  </td>
                  <td className="py-3 px-3 text-right whitespace-nowrap text-gray-900">
                    {formatCurrency(ipo.priceBand.min)}-{formatCurrency(ipo.priceBand.max)}
                  </td>
                  <td className="py-3 px-3 text-right whitespace-nowrap">
                    {ipo.gmp != null ? (
                      <span
                        className={`font-medium ${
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
                          <span className="text-xs ml-1 opacity-75">
                            ({gmpPercent > 0 ? '+' : ''}
                            {gmpPercent.toFixed(0)}%)
                          </span>
                        )}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right text-gray-900 whitespace-nowrap">
                    {ipo.lotSize}
                  </td>
                  <td className="py-3 px-3 text-right text-gray-900 whitespace-nowrap">
                    {ipo.issueSize}
                  </td>
                  <td className="py-3 px-3 text-center text-gray-700 whitespace-nowrap">
                    {formatDateShort(ipo.openDate)}
                  </td>
                  <td className="py-3 px-3 text-center text-gray-700 whitespace-nowrap">
                    {formatDateShort(ipo.closeDate)}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded ${
                        ipo.type === 'Mainboard'
                          ? 'bg-purple-50 text-purple-700'
                          : 'bg-orange-50 text-orange-700'
                      }`}
                    >
                      {ipo.type}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

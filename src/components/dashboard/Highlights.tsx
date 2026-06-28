import { IPO } from '@/lib/types';
import { isToday } from '@/lib/utils';
import StatusBadge from '../ipo/StatusBadge';
import Link from 'next/link';

interface HighlightsProps {
  ipos: IPO[];
}

export default function Highlights({ ipos }: HighlightsProps) {
  const openingToday = ipos.filter((i) => isToday(i.openDate));
  const closingToday = ipos.filter((i) => isToday(i.closeDate));
  const listingToday = ipos.filter(
    (i) => i.listingDate && isToday(i.listingDate)
  );
  const recentlyListed = ipos
    .filter((i) => i.status === 'listed')
    .sort(
      (a, b) =>
        new Date(b.listingDate!).getTime() - new Date(a.listingDate!).getTime()
    )
    .slice(0, 3);

  const sections = [
    {
      title: 'Opening Today',
      items: openingToday,
      emptyText: 'No IPOs opening today',
      icon: (
        <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
    },
    {
      title: 'Closing Today',
      items: closingToday,
      emptyText: 'No IPOs closing today',
      icon: (
        <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Listing Today',
      items: listingToday,
      emptyText: 'No IPOs listing today',
      icon: (
        <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
    },
    {
      title: 'Recently Listed',
      items: recentlyListed,
      emptyText: 'No recent listings',
      icon: (
        <svg className="w-4 h-4 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {sections.map((section) => (
        <div
          key={section.title}
          className="bg-white rounded-xl border border-gray-200 p-4"
        >
          <div className="flex items-center gap-2 mb-3">
            {section.icon}
            <h3 className="font-semibold text-gray-900 text-sm">
              {section.title}
            </h3>
          </div>
          {section.items.length === 0 ? (
            <p className="text-xs text-gray-400 py-2">{section.emptyText}</p>
          ) : (
            <ul className="space-y-1">
              {section.items.map((ipo) => (
                <li key={ipo.id}>
                  <Link
                    href={`/ipo/${ipo.slug}`}
                    className="flex items-center justify-between hover:bg-gray-50 rounded-lg p-2 -mx-2"
                  >
                    <span className="text-sm text-gray-700 truncate mr-2">
                      {ipo.companyName}
                    </span>
                    <StatusBadge status={ipo.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

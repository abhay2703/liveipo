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
    { title: 'Opening Today', items: openingToday, dot: 'bg-emerald-400' },
    { title: 'Closing Today', items: closingToday, dot: 'bg-red-400' },
    { title: 'Listing Today', items: listingToday, dot: 'bg-blue-400' },
    { title: 'Recently Listed', items: recentlyListed, dot: 'bg-purple-400' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {sections.map((section) => (
        <div
          key={section.title}
          className="bg-white rounded-lg border border-gray-200 px-3 py-2.5"
        >
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${section.dot}`} />
            <h3 className="font-medium text-gray-700 text-xs">
              {section.title}
            </h3>
          </div>
          {section.items.length === 0 ? (
            <p className="text-[11px] text-gray-400 py-0.5">None today</p>
          ) : (
            <ul className="space-y-0.5">
              {section.items.map((ipo) => (
                <li key={ipo.id}>
                  <Link
                    href={`/ipo/${ipo.slug}`}
                    className="flex items-center justify-between hover:bg-gray-50 rounded py-1 px-1 -mx-1"
                  >
                    <span className="text-xs text-gray-700 truncate mr-2">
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

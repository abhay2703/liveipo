import { getAllIPOs } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';
import StatusBadge from '@/components/ipo/StatusBadge';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'IPO Calendar',
  description:
    'View upcoming IPO opening dates, closing dates, and listing dates for Indian IPOs in a timeline view.',
};

export const revalidate = 86400;

export default function CalendarPage() {
  const ipos = getAllIPOs();

  type EventType = 'Opens' | 'Closes' | 'Lists';
  type CalendarEvent = { date: string; type: EventType; ipo: (typeof ipos)[0] };

  const events: CalendarEvent[] = ipos
    .flatMap((ipo) => {
      const items: CalendarEvent[] = [
        { date: ipo.openDate, type: 'Opens', ipo },
        { date: ipo.closeDate, type: 'Closes', ipo },
      ];
      if (ipo.listingDate) {
        items.push({ date: ipo.listingDate, type: 'Lists', ipo });
      }
      return items;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const grouped = events.reduce(
    (acc, event) => {
      const key = new Date(event.date).toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric',
      });
      if (!acc[key]) acc[key] = [];
      acc[key].push(event);
      return acc;
    },
    {} as Record<string, typeof events>
  );

  const typeColors = {
    Opens: 'bg-emerald-100 text-emerald-700',
    Closes: 'bg-red-100 text-red-700',
    Lists: 'bg-blue-100 text-blue-700',
  };

  return (
    <div className="container-custom py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">IPO Calendar</h1>
        <p className="text-gray-500 mt-1">
          View all IPO dates &mdash; openings, closings, and listings
        </p>
      </div>

      <div className="flex gap-3 mb-8">
        {(['Opens', 'Closes', 'Lists'] as const).map((type) => (
          <div key={type} className="flex items-center gap-2">
            <span
              className={`inline-block w-3 h-3 rounded-full ${
                type === 'Opens'
                  ? 'bg-emerald-400'
                  : type === 'Closes'
                  ? 'bg-red-400'
                  : 'bg-blue-400'
              }`}
            />
            <span className="text-sm text-gray-600">{type}</span>
          </div>
        ))}
      </div>

      <div className="space-y-10">
        {Object.entries(grouped).map(([month, monthEvents]) => (
          <div key={month}>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 sticky top-16 bg-gray-50 py-2 z-10 border-b border-gray-200">
              {month}
            </h2>
            <div className="space-y-2">
              {monthEvents.map((event, idx) => (
                <Link
                  href={`/ipo/${event.ipo.slug}`}
                  key={`${event.ipo.id}-${event.type}-${idx}`}
                >
                  <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm hover:border-blue-200 transition-all flex items-center gap-4">
                    <div className="text-center min-w-[56px]">
                      <p className="text-2xl font-bold text-gray-900">
                        {new Date(event.date).getDate()}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(event.date).toLocaleDateString('en-IN', {
                          weekday: 'short',
                        })}
                      </p>
                    </div>
                    <div className="h-10 w-px bg-gray-200 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded ${typeColors[event.type]}`}
                        >
                          {event.type}
                        </span>
                        <span className="text-sm font-medium text-gray-900 truncate">
                          {event.ipo.companyName}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {event.ipo.sector} &middot;{' '}
                        {formatCurrency(event.ipo.priceBand.min)}-
                        {formatCurrency(event.ipo.priceBand.max)} &middot;{' '}
                        {event.ipo.type}
                      </p>
                    </div>
                    <div className="flex-shrink-0 hidden sm:block">
                      <StatusBadge status={event.ipo.status} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

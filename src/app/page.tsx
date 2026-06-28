import { getAllIPOs, getSectors, getYears, getLastUpdated } from '@/lib/data';
import SummaryCards from '@/components/dashboard/SummaryCards';
import Highlights from '@/components/dashboard/Highlights';
import IPOList from '@/components/ipo/IPOList';
import Disclaimer from '@/components/ui/Disclaimer';

export const revalidate = 86400;

export default function HomePage() {
  const ipos = getAllIPOs();
  const sectors = getSectors();
  const years = getYears();
  const lastUpdated = getLastUpdated();

  return (
    <div className="container-custom py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Indian IPO Tracker
        </h1>
        <p className="text-gray-500 mt-1">
          Track upcoming, open, and recently listed IPOs in India
        </p>
        <p className="text-xs text-gray-400 mt-2">
          Last updated:{' '}
          {new Date(lastUpdated).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>

      <section className="mb-8">
        <SummaryCards ipos={ipos} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Today&apos;s Highlights
        </h2>
        <Highlights ipos={ipos} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">All IPOs</h2>
        <IPOList ipos={ipos} sectors={sectors} years={years} />
      </section>

      <Disclaimer />
    </div>
  );
}

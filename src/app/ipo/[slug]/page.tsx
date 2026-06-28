import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllIPOs, getIPOBySlug } from '@/lib/data';
import { formatCurrency, formatDate } from '@/lib/utils';
import StatusBadge from '@/components/ipo/StatusBadge';
import IPOTimeline from '@/components/ipo/IPOTimeline';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return getAllIPOs().map((ipo) => ({ slug: ipo.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const ipo = getIPOBySlug(params.slug);
  if (!ipo) return {};
  return {
    title: `${ipo.companyName} IPO - Price Band, Dates & Details`,
    description: `${ipo.companyName} IPO: Price Band ${formatCurrency(ipo.priceBand.min)}-${formatCurrency(ipo.priceBand.max)}, Lot Size ${ipo.lotSize}, Open ${formatDate(ipo.openDate)}, Close ${formatDate(ipo.closeDate)}. ${ipo.sector} | ${ipo.type} IPO.`,
  };
}

export default function IPODetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const ipo = getIPOBySlug(params.slug);
  if (!ipo) notFound();

  const listingGain =
    ipo.listingPrice && ipo.priceBand.max
      ? ((ipo.listingPrice - ipo.priceBand.max) / ipo.priceBand.max) * 100
      : null;

  return (
    <div className="container-custom py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 mb-6"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to all IPOs
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
              <span className="text-blue-600 font-bold text-xl">
                {ipo.companyName.charAt(0)}
              </span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {ipo.companyName}
              </h1>
              <p className="text-gray-500 mt-0.5">
                {ipo.sector} &middot; {ipo.type} &middot;{' '}
                {ipo.exchange.join(', ')}
              </p>
            </div>
          </div>
          <StatusBadge status={ipo.status} />
        </div>

        {ipo.description && (
          <p className="mt-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-5">
            {ipo.description}
          </p>
        )}
      </div>

      <IPOTimeline ipo={ipo} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">IPO Details</h2>
          <dl className="divide-y divide-gray-100">
            {[
              {
                label: 'Price Band',
                value: `${formatCurrency(ipo.priceBand.min)} - ${formatCurrency(ipo.priceBand.max)}`,
              },
              { label: 'Lot Size', value: `${ipo.lotSize} Shares` },
              {
                label: 'Min Investment',
                value: formatCurrency(ipo.lotSize * ipo.priceBand.max),
              },
              { label: 'Issue Size', value: ipo.issueSize },
              { label: 'Face Value', value: formatCurrency(ipo.faceValue) },
              ...(ipo.gmp != null
                ? [
                    {
                      label: 'GMP (Grey Market Premium)',
                      value: `${ipo.gmp > 0 ? '+' : ''}${formatCurrency(ipo.gmp)} (${ipo.priceBand.max ? ((ipo.gmp / ipo.priceBand.max) * 100).toFixed(1) : 0}%)`,
                      highlight: true,
                      positive: ipo.gmp >= 0,
                    },
                  ]
                : []),
              { label: 'Exchange', value: ipo.exchange.join(', ') },
              { label: 'IPO Type', value: ipo.type },
              ...(ipo.listingPrice
                ? [
                    {
                      label: 'Listing Price',
                      value: formatCurrency(ipo.listingPrice),
                      highlight: true,
                    },
                    ...(listingGain !== null
                      ? [
                          {
                            label: 'Listing Gain/Loss',
                            value: `${listingGain >= 0 ? '+' : ''}${listingGain.toFixed(1)}%`,
                            highlight: true,
                            positive: listingGain >= 0,
                          },
                        ]
                      : []),
                  ]
                : []),
            ].map((item: any) => (
              <div
                key={item.label}
                className="flex justify-between py-3 first:pt-0 last:pb-0"
              >
                <dt className="text-sm text-gray-500">{item.label}</dt>
                <dd
                  className={`text-sm font-medium ${
                    item.highlight
                      ? item.positive === false
                        ? 'text-red-600'
                        : item.positive
                        ? 'text-emerald-600'
                        : 'text-gray-900'
                      : 'text-gray-900'
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">
              Important Dates
            </h2>
            <dl className="divide-y divide-gray-100">
              {[
                { label: 'Open Date', value: formatDate(ipo.openDate) },
                { label: 'Close Date', value: formatDate(ipo.closeDate) },
                ...(ipo.listingDate
                  ? [
                      {
                        label: 'Listing Date',
                        value: formatDate(ipo.listingDate),
                      },
                    ]
                  : []),
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between py-3 first:pt-0 last:pb-0"
                >
                  <dt className="text-sm text-gray-500">{item.label}</dt>
                  <dd className="text-sm font-medium text-gray-900">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">
              Other Information
            </h2>
            <dl className="divide-y divide-gray-100">
              {[
                ...(ipo.registrar
                  ? [{ label: 'Registrar', value: ipo.registrar }]
                  : []),
                ...(ipo.promoterHolding
                  ? [
                      {
                        label: 'Promoter Holding',
                        value: ipo.promoterHolding,
                      },
                    ]
                  : []),
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between py-3 first:pt-0 last:pb-0"
                >
                  <dt className="text-sm text-gray-500">{item.label}</dt>
                  <dd className="text-sm font-medium text-gray-900">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {ipo.leadManagers && ipo.leadManagers.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Lead Managers</h2>
          <div className="flex flex-wrap gap-2">
            {ipo.leadManagers.map((lm) => (
              <span
                key={lm}
                className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm text-gray-700"
              >
                {lm}
              </span>
            ))}
          </div>
        </div>
      )}

      {ipo.objective && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">
            Objective of the IPO
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            {ipo.objective}
          </p>
        </div>
      )}
    </div>
  );
}

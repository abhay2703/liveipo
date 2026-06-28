import { IPO } from '@/lib/types';
import { formatDate } from '@/lib/utils';

export default function IPOTimeline({ ipo }: { ipo: IPO }) {
  const steps = [
    {
      label: 'IPO Open',
      date: ipo.openDate,
      completed: ['open', 'closed', 'listed'].includes(ipo.status),
      active: ipo.status === 'open',
    },
    {
      label: 'IPO Close',
      date: ipo.closeDate,
      completed: ['closed', 'listed'].includes(ipo.status),
      active: false,
    },
    ...(ipo.listingDate
      ? [
          {
            label: 'Listing',
            date: ipo.listingDate,
            completed: ipo.status === 'listed',
            active: false,
          },
        ]
      : []),
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
      <h2 className="font-semibold text-gray-900 mb-6">IPO Timeline</h2>
      <div className="relative">
        <div className="flex items-start justify-between">
          {steps.map((step, idx) => (
            <div key={step.label} className="flex flex-col items-center relative z-10 flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                  step.completed
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : step.active
                    ? 'bg-white border-blue-600 text-blue-600'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}
              >
                {step.completed ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <span className="text-sm font-medium">{idx + 1}</span>
                )}
              </div>
              <p className="mt-2 text-sm font-medium text-gray-900">{step.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{formatDate(step.date)}</p>
            </div>
          ))}
        </div>
        <div
          className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 -z-0"
          style={{ marginLeft: '20%', marginRight: '20%' }}
        />
      </div>
    </div>
  );
}

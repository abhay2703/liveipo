import { IPOStatus } from '@/lib/types';

const statusConfig: Record<IPOStatus, { label: string; className: string }> = {
  open: { label: 'Open', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  upcoming: { label: 'Upcoming', className: 'bg-amber-100 text-amber-800 border-amber-200' },
  closed: { label: 'Closed', className: 'bg-red-100 text-red-800 border-red-200' },
  listed: { label: 'Listed', className: 'bg-blue-100 text-blue-800 border-blue-200' },
};

export default function StatusBadge({ status }: { status: IPOStatus }) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.className}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status === 'open' ? 'bg-emerald-500' :
          status === 'upcoming' ? 'bg-amber-500' :
          status === 'closed' ? 'bg-red-500' :
          'bg-blue-500'
        }`}
      />
      {config.label}
    </span>
  );
}

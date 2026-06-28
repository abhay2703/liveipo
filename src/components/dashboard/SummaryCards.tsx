import { IPO } from '@/lib/types';

interface SummaryCardsProps {
  ipos: IPO[];
}

export default function SummaryCards({ ipos }: SummaryCardsProps) {
  const upcoming = ipos.filter((i) => i.status === 'upcoming').length;
  const open = ipos.filter((i) => i.status === 'open').length;
  const closed = ipos.filter((i) => i.status === 'closed').length;
  const listed = ipos.filter((i) => i.status === 'listed').length;

  const cards = [
    {
      label: 'Upcoming',
      count: upcoming,
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
      dot: 'bg-amber-400',
    },
    {
      label: 'Open Now',
      count: open,
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      dot: 'bg-emerald-400',
    },
    {
      label: 'Closed',
      count: closed,
      bg: 'bg-red-50',
      text: 'text-red-700',
      border: 'border-red-200',
      dot: 'bg-red-400',
    },
    {
      label: 'Listed',
      count: listed,
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
      dot: 'bg-blue-400',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-xl border p-5 ${card.bg} ${card.border}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className={`w-2 h-2 rounded-full ${card.dot}`} />
            <p className={`text-sm font-medium ${card.text} opacity-80`}>
              {card.label}
            </p>
          </div>
          <p className={`text-3xl font-bold ${card.text}`}>{card.count}</p>
        </div>
      ))}
    </div>
  );
}

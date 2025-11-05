import { Clock, AlertCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import clsx from 'clsx';

interface SLAChipProps {
  dueDate?: Date;
  isBreach: boolean;
  type: 'response' | 'resolve';
}

const SLAChip = ({ dueDate, isBreach, type }: SLAChipProps) => {
  if (!dueDate) return null;

  const now = new Date();
  const due = new Date(dueDate);
  const isOverdue = now > due;
  const timeRemaining = formatDistanceToNow(due, { addSuffix: true });

  const getColor = () => {
    if (isOverdue || isBreach) return 'bg-red-100 text-red-800 border-red-200';
    const hoursRemaining = (due.getTime() - now.getTime()) / (1000 * 60 * 60);
    if (hoursRemaining < 1) return 'bg-orange-100 text-orange-800 border-orange-200';
    if (hoursRemaining < 4) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-green-100 text-green-800 border-green-200';
  };

  const getIcon = () => {
    if (isOverdue || isBreach) return <AlertCircle className="w-4 h-4" />;
    return <Clock className="w-4 h-4" />;
  };

  return (
    <div className={clsx('inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border', getColor())}>
      {getIcon()}
      <span className="ml-1.5">
        SLA {type === 'response' ? 'Response' : 'Resolve'}: {timeRemaining}
      </span>
    </div>
  );
};

export default SLAChip;

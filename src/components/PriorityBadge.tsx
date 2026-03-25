import { Priority } from '../types';

interface PriorityBadgeProps {
  priority: Priority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const colors = {
    Critical: 'bg-red-50 text-red-700 border-red-200/60 shadow-sm',
    High: 'bg-orange-50 text-orange-700 border-orange-200/60 shadow-sm',
    Medium: 'bg-yellow-50 text-yellow-700 border-yellow-200/60 shadow-sm',
    Low: 'bg-green-50 text-green-700 border-green-200/60 shadow-sm',
  };

  return (
    <span className={`px-2.5 py-1 text-xs font-medium rounded-md border ${colors[priority]}`}>
      {priority}
    </span>
  );
}

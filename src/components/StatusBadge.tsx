import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { ExpiryStatus } from '../types/food';

interface StatusBadgeProps {
  status: ExpiryStatus;
  label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  if (status === 'expired') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-800 whitespace-nowrap shrink-0">
        <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0" aria-hidden="true" />
        <span>{label || 'Expired'}</span>
      </span>
    );
  }

  if (status === 'expiring_soon') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 whitespace-nowrap shrink-0">
        <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
        <span>{label || 'Expiring Soon'}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-[#F0FAF3] px-2.5 py-1 text-xs font-semibold text-[#166534] whitespace-nowrap shrink-0">
      <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0" aria-hidden="true" />
      <span>{label || 'Fresh'}</span>
    </span>
  );
}

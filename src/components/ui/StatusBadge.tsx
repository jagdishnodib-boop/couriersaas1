import React from 'react';

type StatusType =
  | 'booked' |'picked_up' |'in_transit' |'out_for_delivery' |'delivered' |'rto' |'lost' |'pending' |'active' |'inactive' |'paid' |'unpaid' |'partial' |'overdue';

const statusConfig: Record<StatusType, { label: string; className: string; dot: string }> = {
  booked: { label: 'Booked', className: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500' },
  picked_up: { label: 'Picked Up', className: 'bg-indigo-100 text-indigo-700', dot: 'bg-indigo-500' },
  in_transit: { label: 'In Transit', className: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
  out_for_delivery: { label: 'Out for Delivery', className: 'bg-purple-100 text-purple-700', dot: 'bg-purple-500' },
  delivered: { label: 'Delivered', className: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
  rto: { label: 'RTO', className: 'bg-red-100 text-red-700', dot: 'bg-red-500' },
  lost: { label: 'Lost', className: 'bg-gray-100 text-gray-700', dot: 'bg-gray-500' },
  pending: { label: 'Pending', className: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
  active: { label: 'Active', className: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
  inactive: { label: 'Inactive', className: 'bg-gray-100 text-gray-600', dot: 'bg-gray-400' },
  paid: { label: 'Paid', className: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
  unpaid: { label: 'Unpaid', className: 'bg-red-100 text-red-700', dot: 'bg-red-500' },
  partial: { label: 'Partial', className: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
  overdue: { label: 'Overdue', className: 'bg-red-100 text-red-800', dot: 'bg-red-600' },
};

interface StatusBadgeProps {
  status: StatusType;
  showDot?: boolean;
  size?: 'sm' | 'md';
}

export default function StatusBadge({ status, showDot = true, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status] ?? { label: status, className: 'bg-gray-100 text-gray-700', dot: 'bg-gray-400' };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${config.className} ${
        size === 'sm' ? 'px-2 py-0.5 text-2xs' : 'px-2.5 py-0.5 text-xs'
      }`}
    >
      {showDot && <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${config.dot}`} />}
      {config.label}
    </span>
  );
}
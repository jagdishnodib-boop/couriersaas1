import React from 'react';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return <div className={`animate-pulse bg-muted rounded-md ${className}`} />;
}

export function KpiCardSkeleton() {
  return (
    <div className="card-base p-5">
      <div className="flex items-start justify-between mb-4">
        <Skeleton className="h-9 w-9 rounded-lg" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <Skeleton className="h-8 w-24 mb-2" />
      <Skeleton className="h-4 w-32" />
    </div>
  );
}

export function TableRowSkeleton({ cols = 8 }: { cols?: number }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={`skel-col-${i + 1}`} className="px-4 py-3 border-b border-border/50">
          <Skeleton className={`h-4 ${i === 0 ? 'w-28' : i === cols - 1 ? 'w-16' : 'w-20'}`} />
        </td>
      ))}
    </tr>
  );
}

export function ChartSkeleton({ height = 280 }: { height?: number }) {
  return (
    <div className="animate-pulse" style={{ height }}>
      <div className="flex items-end gap-1 h-full">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={`chart-skel-${i + 1}`}
            className="flex-1 bg-muted rounded-t-sm"
            style={{ height: `${30 + (i % 5) * 15}%` }}
          />
        ))}
      </div>
    </div>
  );
}
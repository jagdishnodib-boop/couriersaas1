'use client';

import React from 'react';
import {
  RadialBarChart, RadialBar, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

// Backend integration point: fetch delivery status breakdown from /api/analytics/delivery-status
const statusData = [
  { id: 'ds-delivered', name: 'Delivered', value: 1284, fill: '#16A34A', percentage: 56.2 },
  { id: 'ds-transit', name: 'In Transit', value: 847, fill: 'var(--primary)', percentage: 37.1 },
  { id: 'ds-ofd', name: 'Out for Delivery', value: 324, fill: '#7C3AED', percentage: 14.2 },
  { id: 'ds-rto', name: 'RTO', value: 89, fill: '#DC2626', percentage: 3.9 },
  { id: 'ds-booked', name: 'Booked', value: 218, fill: '#F59E0B', percentage: 9.6 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: typeof statusData[0] }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-card border border-border rounded-xl shadow-elevated px-4 py-3">
      <p className="text-xs font-semibold text-foreground mb-1">{d.name}</p>
      <p className="text-lg font-bold text-foreground font-tabular">{d.value.toLocaleString('en-IN')}</p>
      <p className="text-xs text-muted-foreground">{d.percentage}% of total</p>
    </div>
  );
}

export default function DeliveryStatusChart() {
  const total = statusData.reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="card-base p-5 h-full">
      <div className="mb-4">
        <h3 className="section-header">Delivery Status</h3>
        <p className="text-xs text-muted-foreground">Current period · {total.toLocaleString('en-IN')} total</p>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="30%"
          outerRadius="90%"
          data={statusData}
          startAngle={90}
          endAngle={-270}
        >
          <RadialBar
            dataKey="value"
            cornerRadius={4}
            background={{ fill: 'var(--muted)' }}
          >
            {statusData.map((entry) => (
              <Cell key={entry.id} fill={entry.fill} />
            ))}
          </RadialBar>
          <Tooltip content={<CustomTooltip />} />
        </RadialBarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="space-y-2 mt-2">
        {statusData.map((d) => (
          <div key={d.id} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.fill }} />
              <span className="text-xs text-muted-foreground">{d.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-foreground font-tabular">
                {d.value.toLocaleString('en-IN')}
              </span>
              <span className="text-2xs text-muted-foreground w-10 text-right">{d.percentage}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
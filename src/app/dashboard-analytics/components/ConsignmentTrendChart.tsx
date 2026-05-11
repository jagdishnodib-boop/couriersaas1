'use client';

import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

// Backend integration point: fetch 30-day consignment volume from /api/analytics/consignment-trend
const trendData = [
  { date: '11 Apr', booked: 148, delivered: 132, rto: 8 },
  { date: '12 Apr', booked: 162, delivered: 145, rto: 6 },
  { date: '13 Apr', booked: 134, delivered: 128, rto: 5 },
  { date: '14 Apr', booked: 178, delivered: 161, rto: 9 },
  { date: '15 Apr', booked: 195, delivered: 172, rto: 12 },
  { date: '16 Apr', booked: 183, delivered: 168, rto: 7 },
  { date: '17 Apr', booked: 156, delivered: 141, rto: 8 },
  { date: '18 Apr', booked: 201, delivered: 184, rto: 10 },
  { date: '19 Apr', booked: 224, delivered: 198, rto: 14 },
  { date: '20 Apr', booked: 168, delivered: 152, rto: 6 },
  { date: '21 Apr', booked: 142, delivered: 136, rto: 4 },
  { date: '22 Apr', booked: 189, delivered: 171, rto: 9 },
  { date: '23 Apr', booked: 214, delivered: 193, rto: 11 },
  { date: '24 Apr', booked: 237, delivered: 218, rto: 13 },
  { date: '25 Apr', booked: 256, delivered: 231, rto: 16 },
  { date: '26 Apr', booked: 198, delivered: 180, rto: 8 },
  { date: '27 Apr', booked: 176, delivered: 162, rto: 7 },
  { date: '28 Apr', booked: 222, delivered: 204, rto: 10 },
  { date: '29 Apr', booked: 241, delivered: 219, rto: 12 },
  { date: '30 Apr', booked: 208, delivered: 191, rto: 9 },
  { date: '01 May', booked: 234, delivered: 213, rto: 11 },
  { date: '02 May', booked: 187, delivered: 174, rto: 6 },
  { date: '03 May', booked: 163, delivered: 150, rto: 5 },
  { date: '04 May', booked: 218, delivered: 196, rto: 10 },
  { date: '05 May', booked: 244, delivered: 222, rto: 14 },
  { date: '06 May', booked: 261, delivered: 237, rto: 15 },
  { date: '07 May', booked: 229, delivered: 208, rto: 11 },
  { date: '08 May', booked: 248, delivered: 224, rto: 13 },
  { date: '09 May', booked: 272, delivered: 247, rto: 16 },
  { date: '10 May', booked: 218, delivered: 0, rto: 0 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-card border border-border rounded-xl shadow-elevated px-4 py-3 min-w-[160px]">
      <p className="text-xs font-semibold text-muted-foreground mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={`tt-${entry.name}`} className="flex items-center justify-between gap-4 mb-1">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
            <span className="text-xs text-muted-foreground capitalize">{entry.name}</span>
          </div>
          <span className="text-xs font-bold text-foreground font-tabular">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function ConsignmentTrendChart() {
  return (
    <div className="card-base p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <TrendingUp size={18} className="text-primary" />
            <h3 className="section-header">Consignment Volume Trend</h3>
          </div>
          <p className="text-xs text-muted-foreground">Last 30 days · All branches</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {[
            { key: 'booked', color: 'bg-primary', label: 'Booked' },
            { key: 'delivered', color: 'bg-green-500', label: 'Delivered' },
            { key: 'rto', color: 'bg-red-400', label: 'RTO' },
          ].map((l) => (
            <div key={`legend-${l.key}`} className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
              {l.label}
            </div>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={trendData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-sans)' }}
            tickLine={false}
            axisLine={false}
            interval={4}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-sans)' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="booked"
            stroke="var(--primary)"
            strokeWidth={2}
            fill="url(#gradBooked)"
            dot={false}
            activeDot={{ r: 4, fill: 'var(--primary)', strokeWidth: 0 }}
          />
          <Area
            type="monotone"
            dataKey="delivered"
            stroke="#16A34A"
            strokeWidth={2}
            fill="url(#gradDelivered)"
            dot={false}
            activeDot={{ r: 4, fill: '#16A34A', strokeWidth: 0 }}
          />
          <Area
            type="monotone"
            dataKey="rto"
            stroke="#F87171"
            strokeWidth={1.5}
            fill="url(#gradRto)"
            dot={false}
            activeDot={{ r: 3, fill: '#F87171', strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
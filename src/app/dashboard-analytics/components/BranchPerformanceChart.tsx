'use client';

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,  } from 'recharts';
import { Building2 } from 'lucide-react';

// Backend integration point: fetch branch performance from /api/analytics/branch-performance
const branchData = [
  { id: 'bp-mum', branch: 'Mumbai HQ', bookings: 1842, delivered: 1674, rto: 89, revenue: 1240000 },
  { id: 'bp-del', branch: 'Delhi Central', bookings: 1456, delivered: 1321, rto: 67, revenue: 982000 },
  { id: 'bp-blr', branch: 'Bangalore South', bookings: 1234, delivered: 1148, rto: 48, revenue: 840000 },
  { id: 'bp-che', branch: 'Chennai Port', bookings: 978, delivered: 892, rto: 42, revenue: 672000 },
  { id: 'bp-hyd', branch: 'Hyderabad', bookings: 834, delivered: 769, rto: 31, revenue: 548000 },
  { id: 'bp-pun', branch: 'Pune', bookings: 621, delivered: 578, rto: 24, revenue: 418000 },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-card border border-border rounded-xl shadow-elevated px-4 py-3 min-w-[180px]">
      <p className="text-xs font-semibold text-muted-foreground mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={`bptt-${entry.name}`} className="flex items-center justify-between gap-4 mb-1">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
            <span className="text-xs text-muted-foreground capitalize">{entry.name}</span>
          </div>
          <span className="text-xs font-bold text-foreground font-tabular">
            {entry.name === 'revenue'
              ? `₹${(entry.value / 100000).toFixed(1)}L`
              : entry.value.toLocaleString('en-IN')}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function BranchPerformanceChart() {
  return (
    <div className="card-base p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <Building2 size={18} className="text-primary" />
            <h3 className="section-header">Branch Performance</h3>
          </div>
          <p className="text-xs text-muted-foreground">Bookings vs Delivered vs RTO — current month</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          {[
            { key: 'bookings', color: 'bg-primary', label: 'Bookings' },
            { key: 'delivered', color: 'bg-green-500', label: 'Delivered' },
            { key: 'rto', color: 'bg-red-400', label: 'RTO' },
          ].map((l) => (
            <div key={`bpleg-${l.key}`} className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
              {l.label}
            </div>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={branchData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barGap={3}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="branch"
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-sans)' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--muted-foreground)', fontFamily: 'var(--font-sans)' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="bookings" fill="var(--primary)" radius={[4, 4, 0, 0]} maxBarSize={28} />
          <Bar dataKey="delivered" fill="#16A34A" radius={[4, 4, 0, 0]} maxBarSize={28} />
          <Bar dataKey="rto" fill="#F87171" radius={[4, 4, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>

      {/* Branch Summary Table */}
      <div className="mt-4 overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[560px]">
          <thead>
            <tr>
              {['Branch', 'Bookings', 'Delivered', 'RTO', 'Delivery Rate', 'Revenue MTD'].map((col) => (
                <th key={`bpcol-${col}`} className="px-3 py-2 text-left text-2xs font-semibold text-muted-foreground uppercase tracking-wide border-b border-border">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {branchData.map((b) => {
              const deliveryRate = ((b.delivered / b.bookings) * 100).toFixed(1);
              const isLowRate = parseFloat(deliveryRate) < 92;
              return (
                <tr key={b.id} className="hover:bg-muted/40 transition-colors">
                  <td className="px-3 py-2.5 text-sm font-semibold text-foreground border-b border-border/50">
                    {b.branch}
                  </td>
                  <td className="px-3 py-2.5 text-sm font-tabular text-foreground border-b border-border/50">
                    {b.bookings.toLocaleString('en-IN')}
                  </td>
                  <td className="px-3 py-2.5 text-sm font-tabular text-green-700 font-semibold border-b border-border/50">
                    {b.delivered.toLocaleString('en-IN')}
                  </td>
                  <td className="px-3 py-2.5 text-sm font-tabular text-red-600 border-b border-border/50">
                    {b.rto}
                  </td>
                  <td className="px-3 py-2.5 border-b border-border/50">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-muted rounded-full h-1.5 max-w-[60px]">
                        <div
                          className={`h-1.5 rounded-full ${isLowRate ? 'bg-amber-500' : 'bg-green-500'}`}
                          style={{ width: `${deliveryRate}%` }}
                        />
                      </div>
                      <span className={`text-xs font-semibold font-tabular ${isLowRate ? 'text-amber-700' : 'text-green-700'}`}>
                        {deliveryRate}%
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-sm font-tabular font-semibold text-foreground border-b border-border/50">
                    ₹{(b.revenue / 100000).toFixed(1)}L
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
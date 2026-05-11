'use client';

import React, { useState } from 'react';
import { Clock, CheckCircle2, XCircle, Camera, RotateCcw, FileWarning, Zap, ChevronRight,  } from 'lucide-react';
import { toast } from 'sonner';
import Icon from '@/components/ui/AppIcon';


interface Alert {
  id: string;
  type: 'danger' | 'warning' | 'info' | 'success';
  icon: React.ElementType;
  title: string;
  description: string;
  time: string;
  action?: string;
  dismissed?: boolean;
}

const initialAlerts: Alert[] = [
  {
    id: 'alert-001',
    type: 'danger',
    icon: XCircle,
    title: 'Delivery failed — action required',
    description: 'AWB-MUM-20260508-0042 · Kochi delivery failed. Customer unreachable.',
    time: '18 min ago',
    action: 'Reschedule',
  },
  {
    id: 'alert-002',
    type: 'warning',
    icon: Camera,
    title: '7 consignments missing POD',
    description: 'Delivered but POD not uploaded. ₹2.4L revenue at risk.',
    time: '1h ago',
    action: 'Upload PODs',
  },
  {
    id: 'alert-003',
    type: 'warning',
    icon: Clock,
    title: 'SLA breach risk',
    description: '12 express consignments due for delivery today by 6 PM.',
    time: '2h ago',
    action: 'View List',
  },
  {
    id: 'alert-004',
    type: 'danger',
    icon: RotateCcw,
    title: 'High RTO rate — Pune branch',
    description: 'RTO rate at 8.2% this week, threshold is 5%. Needs review.',
    time: '3h ago',
    action: 'Investigate',
  },
  {
    id: 'alert-005',
    type: 'info',
    icon: FileWarning,
    title: '23 invoices pending approval',
    description: 'Invoices older than 7 days awaiting company admin approval.',
    time: '4h ago',
    action: 'Review',
  },
  {
    id: 'alert-006',
    type: 'info',
    icon: Zap,
    title: 'Subscription renews in 7 days',
    description: 'Professional plan auto-renews on 17 May 2026. ₹12,499/month.',
    time: '6h ago',
    action: 'Manage',
  },
  {
    id: 'alert-007',
    type: 'success',
    icon: CheckCircle2,
    title: 'Daily target achieved',
    description: 'Mumbai HQ exceeded 200 bookings today. Current: 218.',
    time: '8h ago',
  },
];

const alertStyles: Record<Alert['type'], { border: string; iconBg: string; iconColor: string; dot: string }> = {
  danger: { border: 'border-l-red-500', iconBg: 'bg-red-100', iconColor: 'text-red-600', dot: 'bg-red-500' },
  warning: { border: 'border-l-amber-500', iconBg: 'bg-amber-100', iconColor: 'text-amber-700', dot: 'bg-amber-500' },
  info: { border: 'border-l-blue-500', iconBg: 'bg-blue-100', iconColor: 'text-primary', dot: 'bg-primary' },
  success: { border: 'border-l-green-500', iconBg: 'bg-green-100', iconColor: 'text-green-700', dot: 'bg-green-500' },
};

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState<'all' | 'danger' | 'warning'>('all');

  const filtered = alerts.filter((a) => {
    if (filter === 'all') return true;
    return a.type === filter;
  });

  const dangerCount = alerts.filter((a) => a.type === 'danger').length;
  const warningCount = alerts.filter((a) => a.type === 'warning').length;

  const handleDismiss = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    toast.success('Alert dismissed');
  };

  return (
    <div className="card-base overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <h3 className="section-header">Alerts & Notifications</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {dangerCount > 0 && (
              <span className="text-red-600 font-semibold">{dangerCount} critical</span>
            )}
            {dangerCount > 0 && warningCount > 0 && ' · '}
            {warningCount > 0 && (
              <span className="text-amber-700 font-semibold">{warningCount} warnings</span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-1">
          {(['all', 'danger', 'warning'] as const).map((f) => (
            <button
              key={`alert-filter-${f}`}
              onClick={() => setFilter(f)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                filter === f
                  ? 'bg-primary text-white' :'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {f === 'all' ? 'All' : f === 'danger' ? '🔴 Critical' : '🟡 Warning'}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-border max-h-[520px] overflow-y-auto scrollbar-thin">
        {filtered.length === 0 ? (
          <div className="py-10 text-center">
            <CheckCircle2 size={28} className="text-green-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-foreground">All clear!</p>
            <p className="text-xs text-muted-foreground mt-0.5">No alerts in this category</p>
          </div>
        ) : (
          filtered.map((alert) => {
            const styles = alertStyles[alert.type];
            const Icon = alert.icon;
            return (
              <div
                key={alert.id}
                className={`flex gap-3 px-4 py-3.5 border-l-2 ${styles.border} hover:bg-muted/30 transition-colors group`}
              >
                <div className={`w-8 h-8 rounded-lg ${styles.iconBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <Icon size={15} className={styles.iconColor} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-foreground leading-snug">{alert.title}</p>
                  <p className="text-2xs text-muted-foreground mt-0.5 leading-relaxed">{alert.description}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-2xs text-muted-foreground">{alert.time}</span>
                    {alert.action && (
                      <button className="text-2xs text-primary font-semibold hover:underline flex items-center gap-0.5">
                        {alert.action}
                        <ChevronRight size={10} />
                      </button>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleDismiss(alert.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground flex-shrink-0"
                  title="Dismiss alert"
                >
                  <XCircle size={14} />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
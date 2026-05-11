'use client';

import React from 'react';
import {
  Package, PackagePlus, CheckCircle2, AlertTriangle,
  IndianRupee, RotateCcw, FileText, Users, TrendingUp, TrendingDown,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface KpiCardData {
  id: string;
  label: string;
  value: string;
  subValue?: string;
  trend: number;
  trendLabel: string;
  icon: React.ElementType;
  variant: 'default' | 'warning' | 'danger' | 'success' | 'info';
  span?: 'normal' | 'wide';
  isCurrency?: boolean;
}

const kpiData: KpiCardData[] = [
  {
    id: 'kpi-active',
    label: 'Active Consignments',
    value: '1,847',
    subValue: '324 out for delivery',
    trend: 8.4,
    trendLabel: 'vs yesterday',
    icon: Package,
    variant: 'info',
    span: 'wide',
  },
  {
    id: 'kpi-today',
    label: "Today's Bookings",
    value: '218',
    subValue: '42 in last hour',
    trend: 12.1,
    trendLabel: 'vs yesterday',
    icon: PackagePlus,
    variant: 'success',
  },
  {
    id: 'kpi-delivery',
    label: 'Delivery Rate',
    value: '94.2%',
    subValue: 'SLA target: 95%',
    trend: -1.3,
    trendLabel: 'vs last week',
    icon: CheckCircle2,
    variant: 'warning',
  },
  {
    id: 'kpi-pod',
    label: 'Pending POD',
    value: '73',
    subValue: '₹2.4L revenue at risk',
    trend: 18.7,
    trendLabel: 'vs yesterday',
    icon: AlertTriangle,
    variant: 'danger',
  },
  {
    id: 'kpi-revenue',
    label: 'Revenue MTD',
    value: '₹38.6L',
    subValue: 'Target: ₹42L',
    trend: 6.2,
    trendLabel: 'vs last month',
    icon: IndianRupee,
    variant: 'success',
  },
  {
    id: 'kpi-rto',
    label: 'RTO Rate',
    value: '4.8%',
    subValue: '89 RTO this month',
    trend: 0.7,
    trendLabel: 'vs last month',
    icon: RotateCcw,
    variant: 'warning',
  },
  {
    id: 'kpi-invoices',
    label: 'Pending Invoices',
    value: '142',
    subValue: '₹8.9L outstanding',
    trend: -5.2,
    trendLabel: 'vs last week',
    icon: FileText,
    variant: 'default',
  },
  {
    id: 'kpi-staff',
    label: 'Staff Active Today',
    value: '48',
    subValue: 'Across 6 branches',
    trend: 4.3,
    trendLabel: 'vs yesterday',
    icon: Users,
    variant: 'default',
  },
];

const variantStyles: Record<KpiCardData['variant'], {
  card: string; iconBg: string; iconColor: string; valueTint: string;
}> = {
  default: { card: 'bg-card border-border', iconBg: 'bg-muted', iconColor: 'text-muted-foreground', valueTint: '' },
  info: { card: 'gradient-card-blue border-blue-200', iconBg: 'bg-blue-100', iconColor: 'text-primary', valueTint: '' },
  success: { card: 'gradient-card-green border-green-200', iconBg: 'bg-green-100', iconColor: 'text-green-700', valueTint: '' },
  warning: { card: 'gradient-card-amber border-amber-200', iconBg: 'bg-amber-100', iconColor: 'text-amber-700', valueTint: '' },
  danger: { card: 'bg-red-50 border-red-200', iconBg: 'bg-red-100', iconColor: 'text-red-600', valueTint: 'text-red-700' },
};

function KpiCard({ card }: { card: KpiCardData }) {
  const styles = variantStyles[card.variant];
  const isPositive = card.trend > 0;
  const isNegative = card.trend < 0;

  const trendIsGood =
    card.id === 'kpi-pod' || card.id === 'kpi-rto' || card.id === 'kpi-invoices'
      ? !isPositive
      : isPositive;

  const Icon = card.icon;

  return (
    <div
      className={`card-base p-5 border ${styles.card} ${
        card.span === 'wide' ? 'col-span-1 md:col-span-2' : ''
      } flex flex-col gap-3 hover:shadow-elevated transition-shadow duration-200`}
    >
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl ${styles.iconBg} flex items-center justify-center flex-shrink-0`}>
          <Icon size={20} className={styles.iconColor} />
        </div>
        <div
          className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
            trendIsGood
              ? 'bg-green-100 text-green-700' :'bg-red-100 text-red-700'
          }`}
        >
          {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {Math.abs(card.trend)}%
        </div>
      </div>

      <div>
        <p
          className={`text-hero-value font-tabular ${
            styles.valueTint || 'text-foreground'
          } ${card.variant === 'danger' ? 'text-red-700' : ''}`}
        >
          {card.value}
        </p>
        <p className="text-sm font-semibold text-foreground mt-0.5">{card.label}</p>
      </div>

      <div className="flex items-center justify-between">
        {card.subValue && (
          <p className="text-xs text-muted-foreground">{card.subValue}</p>
        )}
        <p className="text-2xs text-muted-foreground ml-auto">{card.trendLabel}</p>
      </div>
    </div>
  );
}

// Grid plan: 8 cards → grid-cols-4 → row 1: hero (col-span-2) + 2 regular = 4 cols
// row 2: 4 regular cards | row 3: 2 regular cards (last 2 span 2 each to fill)
export default function KpiBentoGrid() {
  const heroCard = kpiData[0];
  const regularCards = kpiData.slice(1);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {/* Hero card — spans 2 columns */}
      <KpiCard card={heroCard} />

      {/* Regular cards */}
      {regularCards.map((card) => (
        <KpiCard key={card.id} card={card} />
      ))}
    </div>
  );
}
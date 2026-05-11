import React from 'react';
import AppLayout from '@/components/AppLayout';
import KpiBentoGrid from './components/KpiBentoGrid';
import ConsignmentTrendChart from './components/ConsignmentTrendChart';
import DeliveryStatusChart from './components/DeliveryStatusChart';
import RecentBookingsTable from './components/RecentBookingsTable';
import BranchPerformanceChart from './components/BranchPerformanceChart';
import AlertsPanel from './components/AlertsPanel';
import DashboardHeader from './components/DashboardHeader';

export default function DashboardAnalyticsPage() {
  return (
    <AppLayout pageTitle="Dashboard Analytics" breadcrumb="Operations Overview">
      <div className="space-y-6">
        <DashboardHeader />
        <KpiBentoGrid />

        {/* Charts Row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <ConsignmentTrendChart />
          </div>
          <div className="xl:col-span-1">
            <DeliveryStatusChart />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <RecentBookingsTable />
          </div>
          <div className="xl:col-span-1 space-y-6">
            <AlertsPanel />
          </div>
        </div>

        {/* Branch Performance */}
        <BranchPerformanceChart />
      </div>
    </AppLayout>
  );
}
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Package, PackagePlus, Receipt, TrendingDown, Users, Building2, Bell, Settings, ChevronLeft, ChevronRight, Truck, Camera, CreditCard, BarChart3, ShieldCheck, LogOut, X } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: number;
  group?: string;
}

const navItems: NavItem[] = [
  { id: 'nav-dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard-analytics', group: 'Operations' },
  { id: 'nav-booking', label: 'New Booking', icon: PackagePlus, href: '/booking-entry', group: 'Operations' },
  { id: 'nav-consignments', label: 'Consignments', icon: Package, href: '/dashboard-analytics', badge: 24, group: 'Operations' },
  { id: 'nav-tracking', label: 'Tracking', icon: Truck, href: '/dashboard-analytics', group: 'Operations' },
  { id: 'nav-pod', label: 'POD Upload', icon: Camera, href: '/dashboard-analytics', badge: 7, group: 'Operations' },
  { id: 'nav-invoices', label: 'Billing & GST', icon: Receipt, href: '/dashboard-analytics', group: 'Finance' },
  { id: 'nav-expenses', label: 'Expenses', icon: TrendingDown, href: '/dashboard-analytics', group: 'Finance' },
  { id: 'nav-payments', label: 'Payments', icon: CreditCard, href: '/dashboard-analytics', group: 'Finance' },
  { id: 'nav-reports', label: 'Reports', icon: BarChart3, href: '/dashboard-analytics', group: 'Analytics' },
  { id: 'nav-branches', label: 'Branches', icon: Building2, href: '/dashboard-analytics', group: 'Management' },
  { id: 'nav-staff', label: 'Staff & Roles', icon: Users, href: '/dashboard-analytics', group: 'Management' },
  { id: 'nav-notifications', label: 'Notifications', icon: Bell, href: '/dashboard-analytics', badge: 3, group: 'Management' },
  { id: 'nav-permissions', label: 'Permissions', icon: ShieldCheck, href: '/dashboard-analytics', group: 'Management' },
  { id: 'nav-settings', label: 'Settings', icon: Settings, href: '/dashboard-analytics', group: 'System' },
];

const groups = ['Operations', 'Finance', 'Analytics', 'Management', 'System'];

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User';
  const initials = displayName
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/sign-up-login-screen');
    } catch {
      toast.error('Failed to sign out. Please try again.');
    }
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div
        className={`flex items-center h-16 border-b border-border px-4 flex-shrink-0 ${
          collapsed ? 'justify-center' : 'justify-between'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <AppLogo size={32} />
          {!collapsed && (
            <div className="min-w-0">
              <span className="font-bold text-base text-foreground tracking-tight block truncate">
                CourierSaaS
              </span>
              <span className="text-2xs text-muted-foreground font-medium">Enterprise Platform</span>
            </div>
          )}
        </div>
        {!collapsed && (
          <button
            onClick={() => setCollapsed(true)}
            className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 hidden lg:flex"
            aria-label="Collapse sidebar"
          >
            <ChevronLeft size={16} />
          </button>
        )}
        {collapsed && (
          <button
            onClick={() => setCollapsed(false)}
            className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors hidden lg:flex"
            aria-label="Expand sidebar"
          >
            <ChevronRight size={16} />
          </button>
        )}
      </div>

      {/* Workspace Selector */}
      {!collapsed && (
        <div className="px-3 py-3 border-b border-border flex-shrink-0">
          <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-muted transition-colors group">
            <div className="w-7 h-7 rounded-md gradient-primary flex items-center justify-center flex-shrink-0">
              <Building2 size={14} className="text-white" />
            </div>
            <div className="text-left min-w-0 flex-1">
              <p className="text-xs font-semibold text-foreground truncate">BlueDart Express Ltd</p>
              <p className="text-2xs text-muted-foreground truncate">Mumbai HQ Branch</p>
            </div>
            <ChevronRight size={14} className="text-muted-foreground flex-shrink-0 group-hover:text-foreground" />
          </button>
        </div>
      )}
      {collapsed && (
        <div className="px-3 py-3 border-b border-border flex-shrink-0 flex justify-center">
          <div className="w-8 h-8 rounded-md gradient-primary flex items-center justify-center">
            <Building2 size={15} className="text-white" />
          </div>
        </div>
      )}

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-2">
        {groups.map((group) => {
          const groupItems = navItems.filter((item) => item.group === group);
          if (groupItems.length === 0) return null;
          return (
            <div key={`group-${group}`} className="mb-1">
              {!collapsed && (
                <p className="px-4 pt-3 pb-1 text-2xs font-semibold text-muted-foreground uppercase tracking-widest">
                  {group}
                </p>
              )}
              {collapsed && <div className="mx-3 my-1.5 h-px bg-border" />}
              {groupItems.map((item) => {
                const NavIcon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`flex items-center mx-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group relative
                      ${collapsed ? 'justify-center' : 'gap-3'}
                      ${active ? 'nav-item-active' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
                    title={collapsed ? item.label : undefined}
                  >
                    <NavIcon
                      size={18}
                      className={`flex-shrink-0 ${active ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'}`}
                    />
                    {!collapsed && (
                      <>
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.badge !== undefined && (
                          <span className="ml-auto bg-primary text-primary-foreground text-2xs font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                    {collapsed && item.badge !== undefined && (
                      <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className={`border-t border-border p-3 flex-shrink-0 ${collapsed ? 'flex justify-center' : ''}`}>
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">{initials}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-foreground truncate">{displayName}</p>
              <p className="text-2xs text-muted-foreground truncate">{user?.email || ''}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="p-1.5 rounded-md hover:bg-red-50 text-muted-foreground hover:text-red-600 transition-colors"
              title="Sign out"
            >
              <LogOut size={14} />
            </button>
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
            <span className="text-white text-xs font-bold">{initials}</span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col bg-card border-r border-border sidebar-transition overflow-hidden flex-shrink-0 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
        style={{ height: '100vh', position: 'sticky', top: 0 }}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          <aside className="absolute left-0 top-0 h-full w-64 bg-card border-r border-border shadow-modal flex flex-col">
            <div className="absolute top-4 right-4">
              <button
                onClick={onMobileClose}
                className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
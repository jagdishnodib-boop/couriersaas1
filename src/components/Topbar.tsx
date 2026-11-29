'use client';

import React, { useState } from 'react';
import { Menu, Search, Bell, ChevronDown, Settings, LogOut, User, Building2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface TopbarProps {
  onMobileMenuOpen: () => void;
  pageTitle: string;
  breadcrumb?: string;
}

export default function Topbar({ onMobileMenuOpen, pageTitle, breadcrumb }: TopbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, signOut } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push('/sign-up-login-screen');
    } catch {
      toast.error('Failed to sign out. Please try again.');
    }
  };

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User';
  const displayEmail = user?.email || '';
  const initials = displayName
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const notifications = [
    { id: 'notif-1', type: 'warning', message: '7 consignments pending POD upload', time: '5m ago' },
    { id: 'notif-2', type: 'danger', message: 'AWB-MUM-20260508-0042 delivery failed', time: '18m ago' },
    { id: 'notif-3', type: 'success', message: 'Invoice INV-2026-0891 payment received', time: '1h ago' },
    { id: 'notif-4', type: 'info', message: 'Subscription renews in 7 days', time: '3h ago' },
  ];

  const typeColors: Record<string, string> = {
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-red-100 text-red-700',
    success: 'bg-green-100 text-green-700',
    info: 'bg-blue-100 text-blue-700',
  };

  return (
    <header className="h-14 bg-card border-b border-border flex items-center px-4 gap-4 flex-shrink-0 sticky top-0 z-30">
      {/* Mobile menu */}
      <button
        onClick={onMobileMenuOpen}
        className="lg:hidden p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* Page Title */}
      <div className="flex-1 min-w-0">
        {breadcrumb && (
          <p className="text-2xs text-muted-foreground font-medium">{breadcrumb}</p>
        )}
        <h1 className="text-base font-bold text-foreground truncate">{pageTitle}</h1>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-muted rounded-lg px-3 py-2 w-64">
        <Search size={15} className="text-muted-foreground flex-shrink-0" />
        <input
          type="text"
          placeholder="Search AWB, customer..."
          className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none flex-1 min-w-0"
        />
        <kbd className="hidden lg:inline-flex items-center gap-1 bg-card border border-border rounded px-1.5 py-0.5 text-2xs text-muted-foreground font-mono">
          ⌘K
        </kbd>
      </div>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
          className="relative p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {notifOpen && (
          <div className="absolute right-0 top-full mt-2 w-80 bg-card border border-border rounded-xl shadow-modal z-50 scale-in">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <p className="text-sm font-semibold text-foreground">Notifications</p>
              <span className="badge-status bg-red-100 text-red-700">4 new</span>
            </div>
            <div className="max-h-80 overflow-y-auto scrollbar-thin">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="flex items-start gap-3 px-4 py-3 hover:bg-muted/50 transition-colors border-b border-border/50 last:border-0"
                >
                  <span className={`badge-status mt-0.5 flex-shrink-0 ${typeColors[n.type]}`}>
                    {n.type === 'warning' ? '⚠' : n.type === 'danger' ? '✕' : n.type === 'success' ? '✓' : 'ℹ'}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-foreground font-medium leading-snug">{n.message}</p>
                    <p className="text-2xs text-muted-foreground mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-2.5 border-t border-border">
              <button className="text-xs text-primary font-semibold hover:underline w-full text-center">
                View all notifications
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Profile */}
      <div className="relative">
        <button
          onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
          className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-muted transition-colors"
        >
          <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center">
            <span className="text-white text-xs font-bold">{initials}</span>
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-foreground leading-tight">{displayName}</p>
            <p className="text-2xs text-muted-foreground truncate max-w-[120px]">{displayEmail}</p>
          </div>
          <ChevronDown size={14} className="text-muted-foreground hidden md:block" />
        </button>

        {profileOpen && (
          <div className="absolute right-0 top-full mt-2 w-52 bg-card border border-border rounded-xl shadow-modal z-50 scale-in">
            <div className="px-4 py-3 border-b border-border">
              <p className="text-xs font-semibold text-foreground">{displayName}</p>
              <p className="text-2xs text-muted-foreground truncate">{displayEmail}</p>
            </div>
            <div className="py-1">
              {[
                { id: 'prof-profile', icon: User, label: 'My Profile' },
                { id: 'prof-branch', icon: Building2, label: 'Branch Settings' },
                { id: 'prof-settings', icon: Settings, label: 'Preferences' },
              ].map((item) => (
                <button
                  key={item.id}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                  <item.icon size={15} />
                  {item.label}
                </button>
              ))}
            </div>
            <div className="border-t border-border py-1">
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut size={15} />
                Sign Out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
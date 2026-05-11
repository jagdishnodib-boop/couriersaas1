'use client';

import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignupWizard from './SignupWizard';
import { Truck, Package, MapPin, BarChart3, Shield, Zap } from 'lucide-react';
import AppLogo from '@/components/ui/AppLogo';

const features = [
  { id: 'feat-booking', icon: Package, text: 'End-to-end consignment booking & tracking' },
  { id: 'feat-branch', icon: MapPin, text: 'Multi-branch management with role-based access' },
  { id: 'feat-analytics', icon: BarChart3, text: 'Real-time analytics and GST-ready billing' },
  { id: 'feat-security', icon: Shield, text: 'Enterprise-grade security & data isolation' },
  { id: 'feat-speed', icon: Zap, text: 'Fast, reliable, built for courier operations' },
];

export default function AuthScreen() {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left Panel — Brand */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[42%] gradient-primary flex-col justify-between p-10 xl:p-14 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-white/20" />
          <div className="absolute bottom-32 right-8 w-48 h-48 rounded-full bg-white/10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-white/5" />
        </div>

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Truck size={22} className="text-white" />
          </div>
          <div>
            <span className="text-white font-bold text-xl tracking-tight">CourierSaaS</span>
            <p className="text-blue-200 text-xs font-medium">Enterprise Platform</p>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10">
          <div className="mb-8">
            <h2 className="text-3xl xl:text-4xl font-bold text-white leading-tight mb-4">
              The complete courier
              <br />
              operations platform
            </h2>
            <p className="text-blue-100 text-base leading-relaxed">
              Manage bookings, track shipments, handle billing, and grow your courier business — all in one place.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-3.5">
            {features.map((f) => (
              <div key={f.id} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center flex-shrink-0">
                  <f.icon size={16} className="text-white" />
                </div>
                <p className="text-blue-50 text-sm font-medium">{f.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="relative z-10 grid grid-cols-3 gap-4">
          {[
            { id: 'stat-companies', value: '2,400+', label: 'Companies' },
            { id: 'stat-shipments', value: '18M+', label: 'Shipments' },
            { id: 'stat-uptime', value: '99.9%', label: 'Uptime' },
          ].map((s) => (
            <div key={s.id} className="bg-white/10 rounded-xl p-3 text-center">
              <p className="text-white font-bold text-xl font-tabular">{s.value}</p>
              <p className="text-blue-200 text-xs font-medium mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-10 xl:p-14 overflow-y-auto">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2.5 mb-8">
          <AppLogo size={36} />
          <span className="font-bold text-xl text-foreground">CourierSaaS</span>
        </div>

        <div className="w-full max-w-md">
          {/* Tab Switch */}
          <div className="flex bg-muted rounded-xl p-1 mb-7">
            {(['login', 'signup'] as const).map((tab) => (
              <button
                key={`tab-${tab}`}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-card text-foreground shadow-card'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab === 'login' ? 'Sign In' : 'Register Company'}
              </button>
            ))}
          </div>

          {/* Form */}
          {activeTab === 'login' ? (
            <LoginForm onSwitchToSignup={() => setActiveTab('signup')} />
          ) : (
            <SignupWizard onSwitchToLogin={() => setActiveTab('login')} />
          )}
        </div>
      </div>
    </div>
  );
}
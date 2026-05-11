'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Loader2, Copy, CheckCircle2, AlertCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface LoginFormData {
  email: string;
  password: string;
  remember: boolean;
}

interface DemoCredential {
  role: string;
  email: string;
  password: string;
  badge: string;
  badgeColor: string;
}

const demoCredentials: DemoCredential[] = [
  {
    role: 'Super Admin',
    email: 'superadmin@couriersaas.in',
    password: 'Super@2026!',
    badge: 'Platform',
    badgeColor: 'bg-purple-100 text-purple-700',
  },
  {
    role: 'Company Admin',
    email: 'admin@bluedartexpress.in',
    password: 'BlueDart@2026',
    badge: 'Company',
    badgeColor: 'bg-blue-100 text-blue-700',
  },
  {
    role: 'Branch Staff',
    email: 'staff.mumbai@bluedartexpress.in',
    password: 'Staff@Mumbai1',
    badge: 'Branch',
    badgeColor: 'bg-green-100 text-green-700',
  },
];

interface LoginFormProps {
  onSwitchToSignup: () => void;
}

export default function LoginForm({ onSwitchToSignup }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: { remember: false },
  });

  const handleCopy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleUseCredential = (cred: DemoCredential) => {
    setValue('email', cred.email);
    setValue('password', cred.password);
    toast.success(`${cred.role} credentials loaded`);
  };

  // Backend integration point: replace with actual API call
  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1400));

    const valid = demoCredentials.find(
      (c) => c.email === data.email && c.password === data.password
    );

    if (!valid) {
      setError('root', {
        message: "Invalid credentials — use the demo accounts below to sign in",
      });
      setIsLoading(false);
      return;
    }

    toast.success(`Welcome back! Signed in as ${valid.role}`);
    setIsLoading(false);
    router.push('/dashboard-analytics');
  };

  return (
    <div className="fade-in">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-1">Welcome back</h2>
        <p className="text-sm text-muted-foreground">Sign in to your CourierSaaS account</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Root error */}
        {errors.root && (
          <div className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-red-700 font-medium">{errors.root.message}</p>
          </div>
        )}

        {/* Email */}
        <div>
          <label htmlFor="login-email" className="label-field">
            Work Email
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.in"
            className={`input-field ${errors.email ? 'input-error' : ''}`}
            {...register('email', {
              required: 'Email address is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
          {errors.email && (
            <p className="error-text">
              <AlertCircle size={12} />
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="login-password" className="label-field mb-0">
              Password
            </label>
            <button
              type="button"
              className="text-xs text-primary font-semibold hover:underline"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Your password"
              className={`input-field pr-10 ${errors.password ? 'input-error' : ''}`}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && (
            <p className="error-text">
              <AlertCircle size={12} />
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Remember me */}
        <div className="flex items-center gap-2.5">
          <input
            id="remember-me"
            type="checkbox"
            className="w-4 h-4 rounded border-input text-primary focus:ring-primary"
            {...register('remember')}
          />
          <label htmlFor="remember-me" className="text-sm text-muted-foreground cursor-pointer">
            Keep me signed in for 30 days
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary w-full justify-center py-3 text-sm"
          style={{ minWidth: '100%' }}
        >
          {isLoading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Signing in...
            </>
          ) : (
            'Sign In to Dashboard'
          )}
        </button>
      </form>

      <p className="text-center text-sm text-muted-foreground mt-5">
        New to CourierSaaS?{' '}
        <button
          onClick={onSwitchToSignup}
          className="text-primary font-semibold hover:underline"
        >
          Register your company
        </button>
      </p>

      {/* Demo Credentials */}
      <div className="mt-6 rounded-xl border border-border bg-muted/50 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-border bg-muted">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Demo Accounts — Click to autofill
          </p>
        </div>
        <div className="divide-y divide-border">
          {demoCredentials.map((cred, i) => (
            <div
              key={`demo-cred-${i + 1}`}
              className="flex items-center gap-3 px-4 py-3 hover:bg-card transition-colors cursor-pointer group"
              onClick={() => handleUseCredential(cred)}
            >
              <span className={`badge-status flex-shrink-0 ${cred.badgeColor}`}>{cred.badge}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-foreground">{cred.role}</p>
                <p className="text-2xs text-muted-foreground truncate font-mono">{cred.email}</p>
              </div>
              <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); handleCopy(cred.email, `email-${i}`); }}
                  className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                  title="Copy email"
                >
                  {copiedField === `email-${i}` ? (
                    <CheckCircle2 size={13} className="text-green-600" />
                  ) : (
                    <Copy size={13} />
                  )}
                </button>
                <span className="text-2xs text-primary font-semibold">Use →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
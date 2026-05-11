'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { AlertCircle, Eye, EyeOff, Loader2, CheckCircle2, ChevronRight, Building2, MapPin, User } from 'lucide-react';
import { toast } from 'sonner';

interface CompanyStepData {
  companyName: string;
  gstNumber: string;
  companyType: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  website: string;
}

interface BranchStepData {
  branchName: string;
  branchCode: string;
  branchCity: string;
  branchPincode: string;
  branchPhone: string;
  branchAddress: string;
}

interface AdminStepData {
  adminName: string;
  adminEmail: string;
  adminPhone: string;
  adminPassword: string;
  confirmPassword: string;
  agreeTerms: boolean;
}

type AllFormData = CompanyStepData & BranchStepData & AdminStepData;

interface SignupWizardProps {
  onSwitchToLogin: () => void;
}

const steps = [
  { id: 'step-company', label: 'Company', icon: Building2 },
  { id: 'step-branch', label: 'Branch', icon: MapPin },
  { id: 'step-admin', label: 'Admin Account', icon: User },
];

const indiaStates = [
  'Andhra Pradesh', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala',
  'Maharashtra', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana',
  'Uttar Pradesh', 'West Bengal',
];

export default function SignupWizard({ onSwitchToLogin }: SignupWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm<AllFormData>({ mode: 'onBlur' });

  const adminPassword = watch('adminPassword');

  const stepFields: Record<number, (keyof AllFormData)[]> = {
    0: ['companyName', 'gstNumber', 'companyType', 'city', 'state', 'pincode', 'phone'],
    1: ['branchName', 'branchCode', 'branchCity', 'branchPincode', 'branchPhone'],
    2: ['adminName', 'adminEmail', 'adminPhone', 'adminPassword', 'confirmPassword', 'agreeTerms'],
  };

  const handleNext = async () => {
    const valid = await trigger(stepFields[currentStep]);
    if (valid) setCurrentStep((s) => Math.min(s + 1, 2));
  };

  // Backend integration point: replace with Supabase/API registration call
  const onSubmit = async (data: AllFormData) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    toast.success(`Company "${data.companyName}" registered! Check your email to activate.`);
    setIsLoading(false);
    onSwitchToLogin();
  };

  return (
    <div className="fade-in">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-foreground mb-1">Register your company</h2>
        <p className="text-sm text-muted-foreground">3-step setup — takes about 2 minutes</p>
      </div>

      {/* Step Progress */}
      <div className="flex items-center gap-2 mb-6">
        {steps.map((step, idx) => (
          <React.Fragment key={step.id}>
            <div className="flex items-center gap-2 flex-shrink-0">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 ${
                  idx < currentStep
                    ? 'bg-green-500 text-white'
                    : idx === currentStep
                    ? 'bg-primary text-white' :'bg-muted text-muted-foreground'
                }`}
              >
                {idx < currentStep ? <CheckCircle2 size={14} /> : idx + 1}
              </div>
              {idx === currentStep && (
                <span className="text-xs font-semibold text-foreground">{step.label}</span>
              )}
            </div>
            {idx < steps.length - 1 && (
              <div className={`flex-1 h-0.5 rounded-full transition-colors duration-300 ${idx < currentStep ? 'bg-green-500' : 'bg-border'}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Step 0: Company Details */}
        {currentStep === 0 && (
          <div className="space-y-4 slide-up">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label htmlFor="companyName" className="label-field">Company Name *</label>
                <input
                  id="companyName"
                  type="text"
                  placeholder="BlueDart Express Ltd"
                  className={`input-field ${errors.companyName ? 'input-error' : ''}`}
                  {...register('companyName', { required: 'Company name is required' })}
                />
                {errors.companyName && <p className="error-text"><AlertCircle size={12} />{errors.companyName.message}</p>}
              </div>

              <div>
                <label htmlFor="gstNumber" className="label-field">GST Number *</label>
                <input
                  id="gstNumber"
                  type="text"
                  placeholder="27AABCU9603R1ZX"
                  className={`input-field font-mono text-xs ${errors.gstNumber ? 'input-error' : ''}`}
                  {...register('gstNumber', {
                    required: 'GST number is required',
                    pattern: {
                      value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
                      message: 'Invalid GST format (e.g. 27AABCU9603R1ZX)',
                    },
                  })}
                />
                {errors.gstNumber && <p className="error-text"><AlertCircle size={12} />{errors.gstNumber.message}</p>}
              </div>

              <div>
                <label htmlFor="companyType" className="label-field">Business Type *</label>
                <select
                  id="companyType"
                  className={`input-field ${errors.companyType ? 'input-error' : ''}`}
                  {...register('companyType', { required: 'Select business type' })}
                >
                  <option value="">Select type</option>
                  <option value="courier">Courier Company</option>
                  <option value="logistics">Logistics Provider</option>
                  <option value="freight">Freight Forwarder</option>
                  <option value="ecommerce">E-commerce Fulfillment</option>
                </select>
                {errors.companyType && <p className="error-text"><AlertCircle size={12} />{errors.companyType.message}</p>}
              </div>

              <div>
                <label htmlFor="city" className="label-field">City *</label>
                <input
                  id="city"
                  type="text"
                  placeholder="Mumbai"
                  className={`input-field ${errors.city ? 'input-error' : ''}`}
                  {...register('city', { required: 'City is required' })}
                />
                {errors.city && <p className="error-text"><AlertCircle size={12} />{errors.city.message}</p>}
              </div>

              <div>
                <label htmlFor="state" className="label-field">State *</label>
                <select
                  id="state"
                  className={`input-field ${errors.state ? 'input-error' : ''}`}
                  {...register('state', { required: 'State is required' })}
                >
                  <option value="">Select state</option>
                  {indiaStates.map((s) => (
                    <option key={`state-${s}`} value={s}>{s}</option>
                  ))}
                </select>
                {errors.state && <p className="error-text"><AlertCircle size={12} />{errors.state.message}</p>}
              </div>

              <div>
                <label htmlFor="pincode" className="label-field">Pincode *</label>
                <input
                  id="pincode"
                  type="text"
                  placeholder="400001"
                  maxLength={6}
                  className={`input-field ${errors.pincode ? 'input-error' : ''}`}
                  {...register('pincode', {
                    required: 'Pincode is required',
                    pattern: { value: /^[1-9][0-9]{5}$/, message: 'Enter valid 6-digit pincode' },
                  })}
                />
                {errors.pincode && <p className="error-text"><AlertCircle size={12} />{errors.pincode.message}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="label-field">Phone *</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="9876543210"
                  maxLength={10}
                  className={`input-field ${errors.phone ? 'input-error' : ''}`}
                  {...register('phone', {
                    required: 'Phone is required',
                    pattern: { value: /^[6-9][0-9]{9}$/, message: 'Enter valid 10-digit mobile number' },
                  })}
                />
                {errors.phone && <p className="error-text"><AlertCircle size={12} />{errors.phone.message}</p>}
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Branch Setup */}
        {currentStep === 1 && (
          <div className="space-y-4 slide-up">
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-700 font-medium">
                Set up your first branch (headquarters). You can add more branches after registration.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label htmlFor="branchName" className="label-field">Branch Name *</label>
                <input
                  id="branchName"
                  type="text"
                  placeholder="Mumbai Head Office"
                  className={`input-field ${errors.branchName ? 'input-error' : ''}`}
                  {...register('branchName', { required: 'Branch name is required' })}
                />
                {errors.branchName && <p className="error-text"><AlertCircle size={12} />{errors.branchName.message}</p>}
              </div>

              <div>
                <label htmlFor="branchCode" className="label-field">Branch Code *</label>
                <p className="helper-text -mt-1 mb-1">Short code (e.g. MUM-HQ)</p>
                <input
                  id="branchCode"
                  type="text"
                  placeholder="MUM-HQ"
                  className={`input-field font-mono ${errors.branchCode ? 'input-error' : ''}`}
                  {...register('branchCode', {
                    required: 'Branch code is required',
                    pattern: { value: /^[A-Z0-9-]{3,10}$/, message: 'Use uppercase letters and numbers (3-10 chars)' },
                  })}
                />
                {errors.branchCode && <p className="error-text"><AlertCircle size={12} />{errors.branchCode.message}</p>}
              </div>

              <div>
                <label htmlFor="branchCity" className="label-field">City *</label>
                <input
                  id="branchCity"
                  type="text"
                  placeholder="Mumbai"
                  className={`input-field ${errors.branchCity ? 'input-error' : ''}`}
                  {...register('branchCity', { required: 'Branch city is required' })}
                />
                {errors.branchCity && <p className="error-text"><AlertCircle size={12} />{errors.branchCity.message}</p>}
              </div>

              <div>
                <label htmlFor="branchPincode" className="label-field">Pincode *</label>
                <input
                  id="branchPincode"
                  type="text"
                  placeholder="400001"
                  maxLength={6}
                  className={`input-field ${errors.branchPincode ? 'input-error' : ''}`}
                  {...register('branchPincode', {
                    required: 'Pincode is required',
                    pattern: { value: /^[1-9][0-9]{5}$/, message: 'Enter valid 6-digit pincode' },
                  })}
                />
                {errors.branchPincode && <p className="error-text"><AlertCircle size={12} />{errors.branchPincode.message}</p>}
              </div>

              <div>
                <label htmlFor="branchPhone" className="label-field">Branch Phone *</label>
                <input
                  id="branchPhone"
                  type="tel"
                  placeholder="9876543210"
                  maxLength={10}
                  className={`input-field ${errors.branchPhone ? 'input-error' : ''}`}
                  {...register('branchPhone', {
                    required: 'Phone is required',
                    pattern: { value: /^[6-9][0-9]{9}$/, message: 'Enter valid 10-digit mobile number' },
                  })}
                />
                {errors.branchPhone && <p className="error-text"><AlertCircle size={12} />{errors.branchPhone.message}</p>}
              </div>

              <div className="col-span-2">
                <label htmlFor="branchAddress" className="label-field">Branch Address</label>
                <textarea
                  id="branchAddress"
                  rows={2}
                  placeholder="Shop 12, Andheri East, Mumbai"
                  className="input-field resize-none"
                  {...register('branchAddress')}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Admin Account */}
        {currentStep === 2 && (
          <div className="space-y-4 slide-up">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label htmlFor="adminName" className="label-field">Full Name *</label>
                <input
                  id="adminName"
                  type="text"
                  placeholder="Priya Sharma"
                  className={`input-field ${errors.adminName ? 'input-error' : ''}`}
                  {...register('adminName', { required: 'Admin name is required' })}
                />
                {errors.adminName && <p className="error-text"><AlertCircle size={12} />{errors.adminName.message}</p>}
              </div>

              <div>
                <label htmlFor="adminEmail" className="label-field">Work Email *</label>
                <input
                  id="adminEmail"
                  type="email"
                  placeholder="admin@company.in"
                  className={`input-field ${errors.adminEmail ? 'input-error' : ''}`}
                  {...register('adminEmail', {
                    required: 'Email is required',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                  })}
                />
                {errors.adminEmail && <p className="error-text"><AlertCircle size={12} />{errors.adminEmail.message}</p>}
              </div>

              <div>
                <label htmlFor="adminPhone" className="label-field">Mobile *</label>
                <input
                  id="adminPhone"
                  type="tel"
                  placeholder="9876543210"
                  maxLength={10}
                  className={`input-field ${errors.adminPhone ? 'input-error' : ''}`}
                  {...register('adminPhone', {
                    required: 'Mobile is required',
                    pattern: { value: /^[6-9][0-9]{9}$/, message: 'Invalid mobile number' },
                  })}
                />
                {errors.adminPhone && <p className="error-text"><AlertCircle size={12} />{errors.adminPhone.message}</p>}
              </div>

              <div>
                <label htmlFor="adminPassword" className="label-field">Password *</label>
                <div className="relative">
                  <input
                    id="adminPassword"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Min 8 characters"
                    className={`input-field pr-10 ${errors.adminPassword ? 'input-error' : ''}`}
                    {...register('adminPassword', {
                      required: 'Password is required',
                      minLength: { value: 8, message: 'Minimum 8 characters' },
                      pattern: {
                        value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/,
                        message: 'Must include uppercase, number, and special char',
                      },
                    })}
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.adminPassword && <p className="error-text"><AlertCircle size={12} />{errors.adminPassword.message}</p>}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="label-field">Confirm Password *</label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="Repeat password"
                    className={`input-field pr-10 ${errors.confirmPassword ? 'input-error' : ''}`}
                    {...register('confirmPassword', {
                      required: 'Please confirm password',
                      validate: (v) => v === adminPassword || 'Passwords do not match',
                    })}
                  />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="error-text"><AlertCircle size={12} />{errors.confirmPassword.message}</p>}
              </div>

              <div className="col-span-2">
                <div className="flex items-start gap-2.5">
                  <input
                    id="agreeTerms"
                    type="checkbox"
                    className="w-4 h-4 mt-0.5 rounded border-input text-primary focus:ring-primary"
                    {...register('agreeTerms', { required: 'You must agree to continue' })}
                  />
                  <label htmlFor="agreeTerms" className="text-xs text-muted-foreground cursor-pointer leading-relaxed">
                    I agree to the{' '}
                    <span className="text-primary font-semibold">Terms of Service</span> and{' '}
                    <span className="text-primary font-semibold">Privacy Policy</span>. I confirm this is a legitimate business.
                  </label>
                </div>
                {errors.agreeTerms && <p className="error-text mt-1"><AlertCircle size={12} />{errors.agreeTerms.message}</p>}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center gap-3 mt-6">
          {currentStep > 0 && (
            <button
              type="button"
              onClick={() => setCurrentStep((s) => s - 1)}
              className="btn-secondary flex-1 justify-center py-3"
            >
              Back
            </button>
          )}

          {currentStep < 2 ? (
            <button
              type="button"
              onClick={handleNext}
              className="btn-primary flex-1 justify-center py-3"
            >
              Continue
              <ChevronRight size={16} />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary flex-1 justify-center py-3"
            >
              {isLoading ? (
                <><Loader2 size={16} className="animate-spin" />Registering...</>
              ) : (
                'Complete Registration'
              )}
            </button>
          )}
        </div>
      </form>

      <p className="text-center text-sm text-muted-foreground mt-5">
        Already registered?{' '}
        <button onClick={onSwitchToLogin} className="text-primary font-semibold hover:underline">
          Sign in
        </button>
      </p>
    </div>
  );
}
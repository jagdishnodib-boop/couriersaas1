'use client';

import React, { useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FieldValues } from 'react-hook-form';
import { BookingFormData } from './BookingEntryForm';
import { AlertCircle, Package, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';

interface Props {
  form: UseFormReturn<BookingFormData>;
}

function generateAWB(branch: string = 'MUM'): string {
  const date = new Date();
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yy = date.getFullYear();
  const seq = String(Math.floor(100 + (date.getSeconds() % 900))).padStart(4, '0');
  return `AWB-${branch}-${yy}${mm}${dd}-${seq}`;
}

const serviceTypes = [
  { id: 'svc-express', value: 'express', label: 'Express Delivery', description: '24–48 hours', badge: 'bg-purple-100 text-purple-700' },
  { id: 'svc-standard', value: 'standard', label: 'Standard Delivery', description: '3–5 days', badge: 'bg-slate-100 text-slate-700' },
  { id: 'svc-cargo', value: 'cargo', label: 'Cargo / Heavy', description: '5–7 days', badge: 'bg-amber-100 text-amber-700' },
  { id: 'svc-same', value: 'same_day', label: 'Same Day', description: 'Today only', badge: 'bg-green-100 text-green-700' },
];

export default function ConsignmentDetailsSection({ form }: Props) {
  const [expanded, setExpanded] = useState(true);
  const { register, setValue, watch, formState: { errors } } = form;
  const selectedService = watch('serviceType');

  const handleRegenerateAWB = () => {
    setValue('awbNumber', generateAWB());
    // toast handled in parent
  };

  return (
    <div className="card-base overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Package size={16} className="text-primary" />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-foreground">Consignment Details</p>
            <p className="text-xs text-muted-foreground">AWB, date, service type</p>
          </div>
        </div>
        {expanded ? <ChevronUp size={18} className="text-muted-foreground" /> : <ChevronDown size={18} className="text-muted-foreground" />}
      </button>

      {expanded && (
        <div className="px-5 pb-5 border-t border-border space-y-5 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* AWB */}
            <div>
              <label htmlFor="awbNumber" className="label-field">AWB Number</label>
              <p className="helper-text -mt-1 mb-1.5">Auto-generated · read-only</p>
              <div className="relative">
                <input
                  id="awbNumber"
                  type="text"
                  readOnly
                  className="input-field pr-10 font-mono text-xs bg-muted text-muted-foreground cursor-not-allowed"
                  {...register('awbNumber')}
                />
                <button
                  type="button"
                  onClick={handleRegenerateAWB}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                  title="Regenerate AWB number"
                >
                  <RefreshCw size={13} />
                </button>
              </div>
            </div>

            {/* Booking Date */}
            <div>
              <label htmlFor="bookingDate" className="label-field">Booking Date *</label>
              <input
                id="bookingDate"
                type="date"
                className={`input-field ${errors.bookingDate ? 'input-error' : ''}`}
                {...register('bookingDate', { required: 'Booking date is required' })}
              />
              {errors.bookingDate && <p className="error-text"><AlertCircle size={12} />{errors.bookingDate.message}</p>}
            </div>

            {/* Priority */}
            <div>
              <label htmlFor="priority" className="label-field">Priority</label>
              <select id="priority" className="input-field" {...register('priority')}>
                <option value="normal">Normal</option>
                <option value="high">High Priority</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          {/* Service Type Selection */}
          <div>
            <label className="label-field">Service Type *</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-1.5">
              {serviceTypes.map((svc) => (
                <label
                  key={svc.id}
                  htmlFor={svc.id}
                  className={`flex flex-col gap-1.5 p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-150 ${
                    selectedService === svc.value
                      ? 'border-primary bg-secondary' :'border-border bg-card hover:border-primary/40 hover:bg-muted/50'
                  }`}
                >
                  <input
                    id={svc.id}
                    type="radio"
                    value={svc.value}
                    className="sr-only"
                    {...register('serviceType', { required: true })}
                  />
                  <span className={`badge-status self-start ${svc.badge}`}>{svc.label}</span>
                  <span className="text-xs text-muted-foreground">{svc.description}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Remarks */}
          <div>
            <label htmlFor="remarks" className="label-field">Booking Remarks</label>
            <p className="helper-text -mt-1 mb-1.5">Internal notes — not printed on label</p>
            <textarea
              id="remarks"
              rows={2}
              placeholder="e.g. Handle with care, confirm before delivery..."
              className="input-field resize-none"
              {...register('remarks')}
            />
          </div>
        </div>
      )}
    </div>
  );
}
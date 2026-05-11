'use client';

import React, { useState } from 'react';
import { UseFormReturn } from 'react-hook-form/dist/types';
import { BookingFormData } from './BookingEntryForm';
import { AlertCircle, User, ChevronDown, ChevronUp, Search } from 'lucide-react';

interface Props {
  form: UseFormReturn<BookingFormData>;
}

const indiaStates = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
  'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

// Frequent consignors for quick-fill
const frequentConsignors = [
  { id: 'fc-001', name: 'Tata Motors Ltd', gst: '27AAACT2727Q1ZW', city: 'Mumbai', pincode: '400001', phone: '9820012345' },
  { id: 'fc-002', name: 'Reliance Retail', gst: '27AAACR5055K1Z5', city: 'Mumbai', pincode: '400078', phone: '9820098765' },
  { id: 'fc-003', name: 'Flipkart Logistics', gst: '29AABCF8078M1Z1', city: 'Bangalore', pincode: '560100', phone: '9845012345' },
  { id: 'fc-004', name: 'Mahindra & Mahindra', gst: '27AAACM3025E1ZU', city: 'Mumbai', pincode: '400018', phone: '9820054321' },
];

export default function ConsignorSection({ form }: Props) {
  const [expanded, setExpanded] = useState(true);
  const [showFrequent, setShowFrequent] = useState(false);
  const { register, setValue, formState: { errors } } = form;

  const fillConsignor = (c: typeof frequentConsignors[0]) => {
    setValue('consignorName', c.name);
    setValue('consignorGst', c.gst);
    setValue('consignorPhone', c.phone);
    setValue('consignorCity', c.city);
    setValue('consignorPincode', c.pincode);
    setValue('consignorState', 'Maharashtra');
    setShowFrequent(false);
  };

  return (
    <div className="card-base overflow-hidden">
      <div className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/30 transition-colors">
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-3 flex-1 text-left"
        >
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
            <User size={16} className="text-primary" />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-foreground">Consignor Details</p>
            <p className="text-xs text-muted-foreground">Sender / shipper information</p>
          </div>
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setShowFrequent(!showFrequent); }}
            className="btn-ghost py-1 text-xs"
          >
            <Search size={13} />
            Frequent
          </button>
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="p-1"
          >
            {expanded ? <ChevronUp size={18} className="text-muted-foreground" /> : <ChevronDown size={18} className="text-muted-foreground" />}
          </button>
        </div>
      </div>

      {/* Frequent Consignors Quick Select */}
      {showFrequent && (
        <div className="px-5 pb-3 border-b border-border">
          <p className="text-xs font-semibold text-muted-foreground mb-2">Quick fill from frequent consignors</p>
          <div className="grid grid-cols-2 gap-2">
            {frequentConsignors.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => fillConsignor(c)}
                className="text-left p-2.5 rounded-lg border border-border hover:border-primary hover:bg-secondary transition-all"
              >
                <p className="text-xs font-semibold text-foreground truncate">{c.name}</p>
                <p className="text-2xs text-muted-foreground">{c.city} · {c.pincode}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {expanded && (
        <div className="px-5 pb-5 border-t border-border space-y-4 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="sm:col-span-2">
              <label htmlFor="consignorName" className="label-field">Consignor Name *</label>
              <input
                id="consignorName"
                type="text"
                placeholder="Company or individual name"
                className={`input-field ${errors.consignorName ? 'input-error' : ''}`}
                {...register('consignorName', { required: 'Consignor name is required' })}
              />
              {errors.consignorName && <p className="error-text"><AlertCircle size={12} />{errors.consignorName.message}</p>}
            </div>

            {/* GST */}
            <div>
              <label htmlFor="consignorGst" className="label-field">GST Number</label>
              <p className="helper-text -mt-1 mb-1.5">Optional — for B2B invoicing</p>
              <input
                id="consignorGst"
                type="text"
                placeholder="27AABCU9603R1ZX"
                className={`input-field font-mono text-xs ${errors.consignorGst ? 'input-error' : ''}`}
                {...register('consignorGst', {
                  pattern: {
                    value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
                    message: 'Invalid GST format',
                  },
                })}
              />
              {errors.consignorGst && <p className="error-text"><AlertCircle size={12} />{errors.consignorGst.message}</p>}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="consignorPhone" className="label-field">Mobile Number *</label>
              <input
                id="consignorPhone"
                type="tel"
                placeholder="9876543210"
                maxLength={10}
                className={`input-field ${errors.consignorPhone ? 'input-error' : ''}`}
                {...register('consignorPhone', {
                  required: 'Phone number is required',
                  pattern: { value: /^[6-9][0-9]{9}$/, message: 'Enter valid 10-digit mobile' },
                })}
              />
              {errors.consignorPhone && <p className="error-text"><AlertCircle size={12} />{errors.consignorPhone.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="consignorEmail" className="label-field">Email Address</label>
              <input
                id="consignorEmail"
                type="email"
                placeholder="sender@company.in"
                className={`input-field ${errors.consignorEmail ? 'input-error' : ''}`}
                {...register('consignorEmail', {
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' },
                })}
              />
              {errors.consignorEmail && <p className="error-text"><AlertCircle size={12} />{errors.consignorEmail.message}</p>}
            </div>

            {/* Address */}
            <div className="sm:col-span-2">
              <label htmlFor="consignorAddress" className="label-field">Full Address *</label>
              <textarea
                id="consignorAddress"
                rows={2}
                placeholder="Shop/Plot number, street, area"
                className={`input-field resize-none ${errors.consignorAddress ? 'input-error' : ''}`}
                {...register('consignorAddress', { required: 'Address is required' })}
              />
              {errors.consignorAddress && <p className="error-text"><AlertCircle size={12} />{errors.consignorAddress.message}</p>}
            </div>

            {/* City */}
            <div>
              <label htmlFor="consignorCity" className="label-field">City *</label>
              <input
                id="consignorCity"
                type="text"
                placeholder="Mumbai"
                className={`input-field ${errors.consignorCity ? 'input-error' : ''}`}
                {...register('consignorCity', { required: 'City is required' })}
              />
              {errors.consignorCity && <p className="error-text"><AlertCircle size={12} />{errors.consignorCity.message}</p>}
            </div>

            {/* State */}
            <div>
              <label htmlFor="consignorState" className="label-field">State *</label>
              <select
                id="consignorState"
                className={`input-field ${errors.consignorState ? 'input-error' : ''}`}
                {...register('consignorState', { required: 'State is required' })}
              >
                <option value="">Select state</option>
                {indiaStates.map((s) => (
                  <option key={`csgr-state-${s}`} value={s}>{s}</option>
                ))}
              </select>
              {errors.consignorState && <p className="error-text"><AlertCircle size={12} />{errors.consignorState.message}</p>}
            </div>

            {/* Pincode */}
            <div>
              <label htmlFor="consignorPincode" className="label-field">Pincode *</label>
              <input
                id="consignorPincode"
                type="text"
                placeholder="400001"
                maxLength={6}
                className={`input-field ${errors.consignorPincode ? 'input-error' : ''}`}
                {...register('consignorPincode', {
                  required: 'Pincode is required',
                  pattern: { value: /^[1-9][0-9]{5}$/, message: 'Enter valid 6-digit pincode' },
                })}
              />
              {errors.consignorPincode && <p className="error-text"><AlertCircle size={12} />{errors.consignorPincode.message}</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
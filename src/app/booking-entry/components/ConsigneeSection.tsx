'use client';

import React, { useState } from 'react';
import { FieldValues, UseFormReturn } from 'react-hook-form';
import { BookingFormData } from './BookingEntryForm';
import { AlertCircle, MapPin, ChevronDown, ChevronUp } from 'lucide-react';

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

const destinationBranches = [
  { id: 'db-mum', value: 'MUM-HQ', label: 'Mumbai HQ' },
  { id: 'db-del', value: 'DEL-CTR', label: 'Delhi Central' },
  { id: 'db-blr', value: 'BLR-STH', label: 'Bangalore South' },
  { id: 'db-che', value: 'CHE-PRT', label: 'Chennai Port' },
  { id: 'db-hyd', value: 'HYD-CTR', label: 'Hyderabad' },
  { id: 'db-pun', value: 'PUN-CTR', label: 'Pune' },
  { id: 'db-ahm', value: 'AHM-CTR', label: 'Ahmedabad' },
  { id: 'db-kol', value: 'KOL-CTR', label: 'Kolkata' },
];

export default function ConsigneeSection({ form }: Props) {
  const [expanded, setExpanded] = useState(true);
  const { register, formState: { errors } } = form;

  return (
    <div className="card-base overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
            <MapPin size={16} className="text-green-700" />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-foreground">Consignee Details</p>
            <p className="text-xs text-muted-foreground">Receiver / destination information</p>
          </div>
        </div>
        {expanded ? <ChevronUp size={18} className="text-muted-foreground" /> : <ChevronDown size={18} className="text-muted-foreground" />}
      </button>

      {expanded && (
        <div className="px-5 pb-5 border-t border-border space-y-4 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="sm:col-span-2">
              <label htmlFor="consigneeName" className="label-field">Consignee Name *</label>
              <input
                id="consigneeName"
                type="text"
                placeholder="Receiver's full name or company"
                className={`input-field ${errors.consigneeName ? 'input-error' : ''}`}
                {...register('consigneeName', { required: 'Consignee name is required' })}
              />
              {errors.consigneeName && <p className="error-text"><AlertCircle size={12} />{errors.consigneeName.message}</p>}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="consigneePhone" className="label-field">Mobile Number *</label>
              <input
                id="consigneePhone"
                type="tel"
                placeholder="9876543210"
                maxLength={10}
                className={`input-field ${errors.consigneePhone ? 'input-error' : ''}`}
                {...register('consigneePhone', {
                  required: 'Phone is required',
                  pattern: { value: /^[6-9][0-9]{9}$/, message: 'Enter valid 10-digit mobile' },
                })}
              />
              {errors.consigneePhone && <p className="error-text"><AlertCircle size={12} />{errors.consigneePhone.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="consigneeEmail" className="label-field">Email Address</label>
              <input
                id="consigneeEmail"
                type="email"
                placeholder="receiver@email.com"
                className={`input-field ${errors.consigneeEmail ? 'input-error' : ''}`}
                {...register('consigneeEmail', {
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                })}
              />
              {errors.consigneeEmail && <p className="error-text"><AlertCircle size={12} />{errors.consigneeEmail.message}</p>}
            </div>

            {/* Destination Branch */}
            <div className="sm:col-span-2">
              <label htmlFor="destinationBranch" className="label-field">Destination Branch *</label>
              <p className="helper-text -mt-1 mb-1.5">Branch responsible for last-mile delivery</p>
              <select
                id="destinationBranch"
                className={`input-field ${errors.destinationBranch ? 'input-error' : ''}`}
                {...register('destinationBranch', { required: 'Destination branch is required' })}
              >
                <option value="">Select destination branch</option>
                {destinationBranches.map((b) => (
                  <option key={b.id} value={b.value}>{b.label} ({b.value})</option>
                ))}
              </select>
              {errors.destinationBranch && <p className="error-text"><AlertCircle size={12} />{errors.destinationBranch.message}</p>}
            </div>

            {/* Address */}
            <div className="sm:col-span-2">
              <label htmlFor="consigneeAddress" className="label-field">Delivery Address *</label>
              <textarea
                id="consigneeAddress"
                rows={2}
                placeholder="House/flat number, street, area, landmark"
                className={`input-field resize-none ${errors.consigneeAddress ? 'input-error' : ''}`}
                {...register('consigneeAddress', { required: 'Delivery address is required' })}
              />
              {errors.consigneeAddress && <p className="error-text"><AlertCircle size={12} />{errors.consigneeAddress.message}</p>}
            </div>

            {/* City */}
            <div>
              <label htmlFor="consigneeCity" className="label-field">City *</label>
              <input
                id="consigneeCity"
                type="text"
                placeholder="Delhi"
                className={`input-field ${errors.consigneeCity ? 'input-error' : ''}`}
                {...register('consigneeCity', { required: 'City is required' })}
              />
              {errors.consigneeCity && <p className="error-text"><AlertCircle size={12} />{errors.consigneeCity.message}</p>}
            </div>

            {/* State */}
            <div>
              <label htmlFor="consigneeState" className="label-field">State *</label>
              <select
                id="consigneeState"
                className={`input-field ${errors.consigneeState ? 'input-error' : ''}`}
                {...register('consigneeState', { required: 'State is required' })}
              >
                <option value="">Select state</option>
                {indiaStates.map((s) => (
                  <option key={`csgee-state-${s}`} value={s}>{s}</option>
                ))}
              </select>
              {errors.consigneeState && <p className="error-text"><AlertCircle size={12} />{errors.consigneeState.message}</p>}
            </div>

            {/* Pincode */}
            <div>
              <label htmlFor="consigneePincode" className="label-field">Pincode *</label>
              <input
                id="consigneePincode"
                type="text"
                placeholder="110001"
                maxLength={6}
                className={`input-field ${errors.consigneePincode ? 'input-error' : ''}`}
                {...register('consigneePincode', {
                  required: 'Pincode is required',
                  pattern: { value: /^[1-9][0-9]{5}$/, message: 'Enter valid 6-digit pincode' },
                })}
              />
              {errors.consigneePincode && <p className="error-text"><AlertCircle size={12} />{errors.consigneePincode.message}</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
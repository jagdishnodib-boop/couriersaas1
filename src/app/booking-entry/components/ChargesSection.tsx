'use client';

import React, { useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FieldValues } from 'react-hook-form';
import { BookingFormData } from './BookingEntryForm';
import { AlertCircle, IndianRupee, ChevronDown, ChevronUp, Info } from 'lucide-react';

interface Props {
  form: UseFormReturn<BookingFormData>;
}

const paymentModes = [
  { id: 'pm-paid', value: 'paid', label: 'Prepaid', description: 'Sender pays all charges', color: 'border-green-400 bg-green-50' },
  { id: 'pm-topay', value: 'to_pay', label: 'To Pay', description: 'Receiver pays on delivery', color: 'border-amber-400 bg-amber-50' },
  { id: 'pm-credit', value: 'credit', label: 'Credit', description: 'Monthly billing account', color: 'border-blue-400 bg-blue-50' },
  { id: 'pm-cod', value: 'cod', label: 'COD', description: 'Cash on delivery + freight', color: 'border-purple-400 bg-purple-50' },
];

export default function ChargesSection({ form }: Props) {
  const [expanded, setExpanded] = useState(true);
  const { register, watch, formState: { errors } } = form;

  const paymentMode = watch('paymentMode');
  const freightCharge = watch('freightCharge') || 0;
  const fuelSurcharge = watch('fuelSurcharge') || 0;
  const codAmount = watch('codAmount') || 0;
  const insuranceCharge = watch('insuranceCharge') || 0;
  const gstRate = parseFloat(watch('gstRate') || '18');
  const discount = watch('discount') || 0;

  const subtotal = freightCharge + fuelSurcharge + insuranceCharge;
  const discountAmt = (subtotal * discount) / 100;
  const taxableAmount = subtotal - discountAmt;
  const gstAmount = (taxableAmount * gstRate) / 100;
  const totalAmount = taxableAmount + gstAmount + (paymentMode === 'cod' ? codAmount : 0);

  return (
    <div className="card-base overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-muted/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
            <IndianRupee size={16} className="text-green-700" />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-foreground">Charges & Payment</p>
            <p className="text-xs text-muted-foreground">Freight, GST, payment mode</p>
          </div>
        </div>
        {expanded ? <ChevronUp size={18} className="text-muted-foreground" /> : <ChevronDown size={18} className="text-muted-foreground" />}
      </button>

      {expanded && (
        <div className="px-5 pb-5 border-t border-border space-y-5 pt-4">
          {/* Payment Mode */}
          <div>
            <label className="label-field">Payment Mode *</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-1.5">
              {paymentModes.map((mode) => (
                <label
                  key={mode.id}
                  htmlFor={mode.id}
                  className={`flex flex-col gap-1 p-3 rounded-xl border-2 cursor-pointer transition-all duration-150 ${
                    paymentMode === mode.value
                      ? mode.color
                      : 'border-border bg-card hover:border-primary/40 hover:bg-muted/30'
                  }`}
                >
                  <input
                    id={mode.id}
                    type="radio"
                    value={mode.value}
                    className="sr-only"
                    {...register('paymentMode', { required: true })}
                  />
                  <span className="text-sm font-bold text-foreground">{mode.label}</span>
                  <span className="text-2xs text-muted-foreground leading-snug">{mode.description}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Charge Inputs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {/* Freight */}
            <div>
              <label htmlFor="freightCharge" className="label-field">Freight Charge *</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">₹</span>
                <input
                  id="freightCharge"
                  type="number"
                  min={0}
                  placeholder="0"
                  className={`input-field pl-7 font-tabular ${errors.freightCharge ? 'input-error' : ''}`}
                  {...register('freightCharge', {
                    required: 'Freight charge is required',
                    min: { value: 0, message: 'Cannot be negative' },
                    valueAsNumber: true,
                  })}
                />
              </div>
              {errors.freightCharge && <p className="error-text"><AlertCircle size={12} />{errors.freightCharge.message}</p>}
            </div>

            {/* Fuel Surcharge */}
            <div>
              <label htmlFor="fuelSurcharge" className="label-field">Fuel Surcharge</label>
              <p className="helper-text -mt-1 mb-1">Usually 12-18% of freight</p>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">₹</span>
                <input
                  id="fuelSurcharge"
                  type="number"
                  min={0}
                  placeholder="0"
                  className="input-field pl-7 font-tabular"
                  {...register('fuelSurcharge', { valueAsNumber: true, min: 0 })}
                />
              </div>
            </div>

            {/* Insurance */}
            <div>
              <label htmlFor="insuranceCharge" className="label-field">Insurance Charge</label>
              <p className="helper-text -mt-1 mb-1">0.5–2% of declared value</p>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">₹</span>
                <input
                  id="insuranceCharge"
                  type="number"
                  min={0}
                  placeholder="0"
                  className="input-field pl-7 font-tabular"
                  {...register('insuranceCharge', { valueAsNumber: true, min: 0 })}
                />
              </div>
            </div>

            {/* COD Amount */}
            {paymentMode === 'cod' && (
              <div>
                <label htmlFor="codAmount" className="label-field">COD Amount *</label>
                <p className="helper-text -mt-1 mb-1">Amount to collect on delivery</p>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">₹</span>
                  <input
                    id="codAmount"
                    type="number"
                    min={0}
                    placeholder="0"
                    className={`input-field pl-7 font-tabular ${errors.codAmount ? 'input-error' : ''}`}
                    {...register('codAmount', {
                      required: paymentMode === 'cod' ? 'COD amount required' : false,
                      min: { value: 1, message: 'COD amount must be > 0' },
                      valueAsNumber: true,
                    })}
                  />
                </div>
                {errors.codAmount && <p className="error-text"><AlertCircle size={12} />{errors.codAmount.message}</p>}
              </div>
            )}

            {/* GST Rate */}
            <div>
              <label htmlFor="gstRate" className="label-field">GST Rate *</label>
              <select
                id="gstRate"
                className="input-field"
                {...register('gstRate', { required: true })}
              >
                <option value="0">0% (Exempt)</option>
                <option value="5">5% GST</option>
                <option value="12">12% GST</option>
                <option value="18">18% GST</option>
              </select>
            </div>

            {/* Discount */}
            <div>
              <label htmlFor="discount" className="label-field">Discount %</label>
              <div className="relative">
                <input
                  id="discount"
                  type="number"
                  min={0}
                  max={100}
                  placeholder="0"
                  className="input-field pr-7 font-tabular"
                  {...register('discount', { valueAsNumber: true, min: 0, max: 100 })}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">%</span>
              </div>
            </div>
          </div>

          {/* Live Charge Summary */}
          <div className="bg-muted/60 rounded-xl p-4 border border-border">
            <div className="flex items-center gap-2 mb-3">
              <Info size={14} className="text-muted-foreground" />
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Live Charge Breakdown</p>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Freight Charge', value: freightCharge },
                { label: 'Fuel Surcharge', value: fuelSurcharge },
                { label: 'Insurance', value: insuranceCharge },
              ].map((row) => (
                <div key={`charge-${row.label}`} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{row.label}</span>
                  <span className="font-tabular font-medium">₹{row.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              ))}

              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-700">
                  <span>Discount ({discount}%)</span>
                  <span className="font-tabular font-medium">−₹{discountAmt.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              )}

              <div className="flex justify-between text-sm border-t border-border pt-2 mt-1">
                <span className="text-muted-foreground">Taxable Amount</span>
                <span className="font-tabular font-medium">₹{taxableAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>

              <div className="flex justify-between text-sm text-amber-700">
                <span>GST ({gstRate}%)</span>
                <span className="font-tabular font-medium">₹{gstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>

              {paymentMode === 'cod' && codAmount > 0 && (
                <div className="flex justify-between text-sm text-purple-700">
                  <span>COD Amount</span>
                  <span className="font-tabular font-medium">₹{codAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              )}

              <div className="flex justify-between border-t-2 border-border pt-2 mt-1">
                <span className="text-base font-bold text-foreground">Total Amount</span>
                <span className="text-base font-bold text-primary font-tabular">
                  ₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
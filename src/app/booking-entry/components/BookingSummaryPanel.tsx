'use client';

import React from 'react';
import { BookingFormData } from './BookingEntryForm';
import { Loader2, Printer, FileText, CheckCircle2 } from 'lucide-react';

interface Props {
  formData: Partial<BookingFormData>;
  isSubmitting: boolean;
}

const serviceLabels: Record<string, string> = {
  express: 'Express Delivery',
  standard: 'Standard Delivery',
  cargo: 'Cargo / Heavy',
  same_day: 'Same Day',
};

const paymentLabels: Record<string, string> = {
  paid: 'Prepaid',
  to_pay: 'To Pay',
  credit: 'Credit',
  cod: 'COD',
};

export default function BookingSummaryPanel({ formData, isSubmitting }: Props) {
  const {
    awbNumber, serviceType, paymentMode,
    consignorName, consignorCity,
    consigneeName, consigneeCity,
    pieces, actualWeight,
    freightCharge = 0, fuelSurcharge = 0, insuranceCharge = 0,
    gstRate = '18', discount = 0, codAmount = 0,
  } = formData;

  const subtotal = freightCharge + fuelSurcharge + insuranceCharge;
  const discountAmt = (subtotal * discount) / 100;
  const taxableAmount = subtotal - discountAmt;
  const gstAmount = (taxableAmount * parseFloat(gstRate)) / 100;
  const totalAmount = taxableAmount + gstAmount + (paymentMode === 'cod' ? codAmount : 0);

  const isComplete =
    awbNumber &&
    consignorName &&
    consigneeName &&
    actualWeight &&
    actualWeight > 0 &&
    freightCharge > 0;

  return (
    <div className="card-base overflow-hidden sticky top-20">
      {/* AWB Preview */}
      <div className="gradient-primary px-5 py-4">
        <p className="text-blue-200 text-2xs font-semibold uppercase tracking-widest mb-1">AWB Number</p>
        <p className="text-white font-mono font-bold text-base tracking-wide">{awbNumber || '—'}</p>
        {serviceType && (
          <span className="inline-block mt-2 px-2 py-0.5 bg-white/20 text-white text-xs font-semibold rounded-full">
            {serviceLabels[serviceType] ?? serviceType}
          </span>
        )}
      </div>

      <div className="p-5 space-y-4">
        {/* Route */}
        <div>
          <p className="text-2xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Route</p>
          <div className="flex items-start gap-3">
            <div className="flex flex-col items-center gap-1 pt-0.5">
              <span className="w-2.5 h-2.5 rounded-full bg-primary border-2 border-white ring-2 ring-primary/30" />
              <span className="w-0.5 h-8 bg-border" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-600 border-2 border-white ring-2 ring-green-500/30" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <p className="text-xs font-semibold text-foreground truncate">{consignorName || 'Consignor name'}</p>
                <p className="text-2xs text-muted-foreground">{consignorCity || 'Origin city'}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground truncate">{consigneeName || 'Consignee name'}</p>
                <p className="text-2xs text-muted-foreground">{consigneeCity || 'Destination city'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Package Info */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-muted rounded-lg p-3">
            <p className="text-2xs text-muted-foreground mb-0.5">Pieces</p>
            <p className="text-sm font-bold font-tabular text-foreground">{pieces || '—'}</p>
          </div>
          <div className="bg-muted rounded-lg p-3">
            <p className="text-2xs text-muted-foreground mb-0.5">Weight</p>
            <p className="text-sm font-bold font-tabular text-foreground">
              {actualWeight ? `${actualWeight} kg` : '—'}
            </p>
          </div>
          <div className="bg-muted rounded-lg p-3">
            <p className="text-2xs text-muted-foreground mb-0.5">Payment</p>
            <p className="text-sm font-bold text-foreground">{paymentMode ? paymentLabels[paymentMode] : '—'}</p>
          </div>
          <div className="bg-muted rounded-lg p-3">
            <p className="text-2xs text-muted-foreground mb-0.5">GST Rate</p>
            <p className="text-sm font-bold font-tabular text-foreground">{gstRate}%</p>
          </div>
        </div>

        {/* Charge Summary */}
        <div className="border-t border-border pt-4">
          <p className="text-2xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Charge Summary</p>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Freight</span>
              <span className="font-tabular">₹{freightCharge.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Fuel Surcharge</span>
              <span className="font-tabular">₹{fuelSurcharge.toLocaleString('en-IN')}</span>
            </div>
            {insuranceCharge > 0 && (
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Insurance</span>
                <span className="font-tabular">₹{insuranceCharge.toLocaleString('en-IN')}</span>
              </div>
            )}
            {discount > 0 && (
              <div className="flex justify-between text-xs text-green-700">
                <span>Discount</span>
                <span className="font-tabular">−₹{discountAmt.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-xs text-amber-700">
              <span>GST ({gstRate}%)</span>
              <span className="font-tabular">₹{gstAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-sm border-t border-border pt-2 mt-1">
              <span>Total</span>
              <span className="text-primary font-tabular">₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>

        {/* Readiness Indicator */}
        <div className={`flex items-center gap-2 p-3 rounded-lg text-xs font-semibold ${
          isComplete ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
        }`}>
          {isComplete ? <CheckCircle2 size={14} /> : <Loader2 size={14} className="animate-spin" />}
          {isComplete ? 'Booking ready to submit' : 'Fill required fields to continue'}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full justify-center py-3 text-sm hidden xl:flex"
        >
          {isSubmitting ? (
            <><Loader2 size={16} className="animate-spin" />Creating Booking...</>
          ) : (
            'Confirm & Create Booking'
          )}
        </button>

        {/* Secondary Actions */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            className="btn-ghost text-xs py-2 justify-center border border-border"
          >
            <Printer size={13} />
            Print Label
          </button>
          <button
            type="button"
            className="btn-ghost text-xs py-2 justify-center border border-border"
          >
            <FileText size={13} />
            Save Draft
          </button>
        </div>
      </div>
    </div>
  );
}
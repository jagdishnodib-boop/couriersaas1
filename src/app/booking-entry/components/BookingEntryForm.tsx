'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import ConsignorSection from './ConsignorSection';
import ConsigneeSection from './ConsigneeSection';
import PackageSection from './PackageSection';
import ChargesSection from './ChargesSection';
import ConsignmentDetailsSection from './ConsignmentDetailsSection';
import BookingSummaryPanel from './BookingSummaryPanel';
import { Loader2, CheckCircle2, RotateCcw } from 'lucide-react';

export interface BookingFormData {
  // Consignment
  awbNumber: string;
  bookingDate: string;
  serviceType: string;
  priority: string;
  remarks: string;

  // Consignor
  consignorName: string;
  consignorGst: string;
  consignorPhone: string;
  consignorEmail: string;
  consignorAddress: string;
  consignorCity: string;
  consignorState: string;
  consignorPincode: string;

  // Consignee
  consigneeName: string;
  consigneePhone: string;
  consigneeEmail: string;
  consigneeAddress: string;
  consigneeCity: string;
  consigneeState: string;
  consigneePincode: string;
  destinationBranch: string;

  // Package
  pieces: number;
  actualWeight: number;
  length: number;
  breadth: number;
  height: number;
  commodityType: string;
  declaredValue: number;
  packingType: string;
  isFragile: boolean;
  specialInstructions: string;

  // Charges
  paymentMode: string;
  freightCharge: number;
  fuelSurcharge: number;
  codAmount: number;
  insuranceCharge: number;
  gstRate: string;
  discount: number;
}

function generateAWB(branch: string = 'MUM'): string {
  const date = new Date();
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yy = date.getFullYear();
  const seq = String(Math.floor(100 + (date.getSeconds() % 900))).padStart(4, '0');
  return `AWB-${branch}-${yy}${mm}${dd}-${seq}`;
}

const staticDefaults: Omit<BookingFormData, 'awbNumber' | 'bookingDate'> = {
  serviceType: 'express',
  priority: 'normal',
  remarks: '',
  consignorName: '',
  consignorGst: '',
  consignorPhone: '',
  consignorEmail: '',
  consignorAddress: '',
  consignorCity: '',
  consignorState: '',
  consignorPincode: '',
  consigneeName: '',
  consigneePhone: '',
  consigneeEmail: '',
  consigneeAddress: '',
  consigneeCity: '',
  consigneeState: '',
  consigneePincode: '',
  destinationBranch: '',
  pieces: 1,
  actualWeight: 0,
  length: 0,
  breadth: 0,
  height: 0,
  commodityType: '',
  declaredValue: 0,
  packingType: 'box',
  isFragile: false,
  specialInstructions: '',
  paymentMode: 'paid',
  freightCharge: 0,
  fuelSurcharge: 0,
  codAmount: 0,
  insuranceCharge: 0,
  gstRate: '18',
  discount: 0,
};

export default function BookingEntryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastAWB, setLastAWB] = useState('');
  const [mounted, setMounted] = useState(false);

  const form = useForm<BookingFormData>({
    mode: 'onBlur',
    defaultValues: {
      ...staticDefaults,
      awbNumber: '',
      bookingDate: '',
    },
  });

  // Set date-dependent defaults only on client after mount to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
    form.setValue('awbNumber', generateAWB());
    form.setValue('bookingDate', new Date().toISOString().split('T')[0]);
  }, []);

  const watchedValues = form.watch();

  // Backend integration point: POST /api/consignments with full booking payload
  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLastAWB(data.awbNumber);
    setSubmitted(true);
    setIsSubmitting(false);
    toast.success(`Booking created! AWB: ${data.awbNumber}`);
  };

  const handleNewBooking = () => {
    form.reset({
      ...staticDefaults,
      awbNumber: generateAWB(),
      bookingDate: new Date().toISOString().split('T')[0],
    });
    setSubmitted(false);
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center fade-in">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <CheckCircle2 size={40} className="text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
        <p className="text-muted-foreground mb-2">Your consignment has been booked successfully.</p>
        <div className="bg-muted rounded-xl px-6 py-4 mb-8 inline-block">
          <p className="text-xs text-muted-foreground mb-1">AWB Number</p>
          <p className="text-xl font-bold font-mono text-primary">{lastAWB}</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleNewBooking} className="btn-primary">
            <RotateCcw size={16} />
            Create Another Booking
          </button>
          <button className="btn-secondary">
            Print Label
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <div className="flex flex-col xl:flex-row gap-6 items-start">
        {/* Left: Form Sections */}
        <div className="flex-1 min-w-0 space-y-5">
          <ConsignmentDetailsSection form={form} />
          <ConsignorSection form={form} />
          <ConsigneeSection form={form} />
          <PackageSection form={form} />
          <ChargesSection form={form} />

          {/* Mobile Submit */}
          <div className="xl:hidden">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full justify-center py-3.5 text-base"
            >
              {isSubmitting ? (
                <><Loader2 size={18} className="animate-spin" />Creating Booking...</>
              ) : (
                'Confirm & Create Booking'
              )}
            </button>
          </div>
        </div>

        {/* Right: Summary Panel */}
        <div className="w-full xl:w-80 2xl:w-96 flex-shrink-0 sticky top-20">
          <BookingSummaryPanel
            formData={watchedValues}
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </form>
  );
}
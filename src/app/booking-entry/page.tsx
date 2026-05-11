import React from 'react';
import AppLayout from '@/components/AppLayout';
import BookingEntryForm from './components/BookingEntryForm';

export default function BookingEntryPage() {
  return (
    <AppLayout pageTitle="New Booking" breadcrumb="Operations · Consignments">
      <BookingEntryForm />
    </AppLayout>
  );
}
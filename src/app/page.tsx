import React from 'react';
import { redirect } from 'next/navigation';

// Entry point redirects to login
export default function Home() {
  redirect('/sign-up-login-screen');
}
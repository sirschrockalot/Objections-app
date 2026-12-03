'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AuthGuard from '@/components/AuthGuard';

function GoHome() {
  const router = useRouter();
  useEffect(() => {
    router.push('/');
  }, [router]);
  return null;
}

/**
 * Same sign-in as every other page: with suite sign-in on it is the Presidential Digs card (or an
 * instant sign-in when a suite session exists); otherwise the original password forms.
 */
export default function AuthPage() {
  return (
    <AuthGuard>
      <GoHome />
    </AuthGuard>
  );
}

"use client";

import AccountRejected from "@/pages/AccountRejected";

// Force dynamic rendering to prevent SSR issues with AuthProvider
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function AccountRejectedPage() {
  return <AccountRejected />;
}


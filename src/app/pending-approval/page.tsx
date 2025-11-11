"use client";

import PendingApproval from "@/pages/PendingApproval";

// Force dynamic rendering to prevent SSR issues with AuthProvider
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function PendingApprovalPage() {
  return <PendingApproval />;
}


"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import Leads from "@/pages/Leads";

// Force dynamic rendering to prevent SSR issues with AuthProvider
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function LeadsPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <Leads />
      </DashboardLayout>
    </ProtectedRoute>
  );
}


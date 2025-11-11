"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import Clock from "@/pages/Clock";

// Force dynamic rendering to prevent SSR issues with AuthProvider
export const dynamic = 'force-dynamic';
export const dynamicParams = true;
export const fetchCache = 'force-no-store';

export default function ClockPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <Clock />
      </DashboardLayout>
    </ProtectedRoute>
  );
}


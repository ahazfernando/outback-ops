"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import Ratings from "@/pages/Ratings";

// Force dynamic rendering to prevent SSR issues with AuthProvider
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function RatingsPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <Ratings />
      </DashboardLayout>
    </ProtectedRoute>
  );
}


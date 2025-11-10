"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import Ratings from "@/pages/Ratings";

export default function RatingsPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <Ratings />
      </DashboardLayout>
    </ProtectedRoute>
  );
}


"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import Clock from "@/pages/Clock";

export default function ClockPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <Clock />
      </DashboardLayout>
    </ProtectedRoute>
  );
}


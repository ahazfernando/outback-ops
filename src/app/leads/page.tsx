"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import Leads from "@/pages/Leads";

export default function LeadsPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <Leads />
      </DashboardLayout>
    </ProtectedRoute>
  );
}


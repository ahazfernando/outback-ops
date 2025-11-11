"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import ComingSoon from "@/pages/ComingSoon";

// Force dynamic rendering to prevent SSR issues with AuthProvider
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function LeavePage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <ComingSoon
          title="Leave Management"
          description="Employee leave request and approval system"
          features={[
            'Submit leave requests with date ranges',
            'Manager approval workflow',
            'Leave balance tracking',
            'Calendar integration',
            'Automatic conflict detection'
          ]}
        />
      </DashboardLayout>
    </ProtectedRoute>
  );
}


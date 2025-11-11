"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import ComingSoon from "@/pages/ComingSoon";

// Force dynamic rendering to prevent SSR issues with AuthProvider
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function SaasPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <ComingSoon
          title="SaaS Monetization"
          description="Productization and monetization configuration"
          features={[
            'Subscription plan management',
            'Pricing tier configuration',
            'Usage tracking and billing',
            'Customer portal integration',
            'Revenue analytics dashboard'
          ]}
        />
      </DashboardLayout>
    </ProtectedRoute>
  );
}


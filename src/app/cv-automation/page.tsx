"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import ComingSoon from "@/pages/ComingSoon";

// Force dynamic rendering to prevent SSR issues with AuthProvider
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function CvAutomationPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <ComingSoon
          title="CV Creation Automation"
          description="Automated CV/resume generation system"
          features={[
            'Template-based CV generation',
            'Employee data integration',
            'Multiple format exports (PDF, DOCX)',
            'Custom branding options',
            'Bulk generation capabilities'
          ]}
        />
      </DashboardLayout>
    </ProtectedRoute>
  );
}


import Signup from "@/pages/Signup";

// Force dynamic rendering to prevent SSR issues with AuthProvider
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function SignupPage() {
  return <Signup />;
}


import Login from "@/pages/Login";

// Force dynamic rendering to prevent SSR issues with AuthProvider
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function LoginPage() {
  return <Login />;
}


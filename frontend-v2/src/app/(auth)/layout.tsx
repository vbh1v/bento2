import { SignupAnimation } from '@/components/auth/signup-animation';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        {children}
      </div>
      <div className="hidden lg:flex flex-1 items-center justify-center bg-muted">
        <SignupAnimation />
      </div>
    </div>
  );
}

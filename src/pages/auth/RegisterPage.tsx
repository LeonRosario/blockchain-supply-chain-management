import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Workflow } from 'lucide-react';
import { AuthComponent, type SignUpPayload } from '@/components/ui/sign-up';
import { GlobalSpinner, ThemeToggle } from '@/components/common';
import { useToast } from '@/components/ui';
import { useAuth } from '@/hooks';
import { USER_ROLES, type UserRole } from '@/types';

function getRegistrationError(error: unknown): string {
  const maybeError = error as {
    message?: string;
    response?: { data?: { message?: string } };
  };

  return (
    maybeError.response?.data?.message ??
    maybeError.message ??
    'Registration failed. Please try again.'
  );
}

export default function RegisterPage() {
  const { register, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const from =
    (location.state as { from?: Location })?.from?.pathname ?? '/dashboard';

  const handleSignUp = async (payload: SignUpPayload) => {
    setHasSubmitted(true);
    try {
      await register({
        name: payload.name,
        email: payload.email,
        password: payload.password,
        confirmPassword: payload.confirmPassword,
        role: payload.role as UserRole,
      });
    } catch (error) {
      throw new Error(getRegistrationError(error));
    }
  };

  if (isLoading) return <GlobalSpinner />;
  if (isAuthenticated && !hasSubmitted) {
    return <Navigate to={from} replace />;
  }

  return (
    <>
      <AuthComponent
        brandName="ChainFlow"
        logo={
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sun text-ink-solid shadow-soft">
            <Workflow className="h-4 w-4" />
          </span>
        }
        eyebrow="Join the workspace"
        heading="Create your account"
        description="Join the supply chain network."
        roleOptions={USER_ROLES}
        defaultRole="manufacturer"
        onSignUp={handleSignUp}
        onSuccess={() => navigate(from, { replace: true })}
        successActionLabel="Open dashboard"
        onGoogleSignIn={() =>
          toast({
            title: 'Google sign-in is not set up',
            description: 'Create your account with your email and password instead.',
          })
        }
        footer={
          <p className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link
              to="/auth/login"
              className="font-semibold text-foreground underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
          </p>
        }
      />

      <div className="fixed right-4 top-4 z-20 flex items-center gap-1">
        <Link
          to="/"
          aria-label="Back to ChainFlow home"
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Home</span>
        </Link>
        <ThemeToggle />
      </div>
    </>
  );
}

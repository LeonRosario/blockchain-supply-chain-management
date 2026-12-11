import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Workflow } from 'lucide-react';
import { AuthComponent, type SignInPayload } from '@/components/ui/sign-up';
import { GlobalSpinner, ThemeToggle } from '@/components/common';
import { useToast } from '@/components/ui';
import { useAuth } from '@/hooks';

function getLoginError(error: unknown): string {
  const maybeError = error as {
    message?: string;
    response?: { data?: { message?: string } };
  };

  return (
    maybeError.response?.data?.message ??
    maybeError.message ??
    'Unable to sign in. Please try again.'
  );
}

export default function LoginPage() {
  const { login, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const from =
    (location.state as { from?: Location })?.from?.pathname ?? '/dashboard';

  const handleSignIn = async (payload: SignInPayload) => {
    setHasSubmitted(true);
    try {
      await login({ email: payload.email, password: payload.password });
    } catch (error) {
      throw new Error(getLoginError(error));
    }
  };

  if (isLoading) return <GlobalSpinner />;
  if (isAuthenticated && !hasSubmitted) {
    return <Navigate to={from} replace />;
  }

  return (
    <>
      <AuthComponent
        mode="sign-in"
        brandName="ChainFlow"
        eyebrow="Welcome back"
        heading="Sign in to your account"
        description="Use the credentials issued by your organisation."
        logo={
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sun text-ink-solid shadow-soft">
            <Workflow className="h-4 w-4" />
          </span>
        }
        onSignIn={handleSignIn}
        onSuccess={() => navigate(from, { replace: true })}
        onGoogleSignIn={() =>
          toast({
            title: 'Google sign-in is not set up',
            description: 'Sign in with your email and password instead.',
          })
        }
        footer={
          <p className="text-sm text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link
              to="/auth/register"
              className="font-semibold text-foreground underline-offset-4 hover:underline"
            >
              Create one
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

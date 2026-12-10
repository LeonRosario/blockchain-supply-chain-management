import {
  Children,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ComponentPropsWithRef,
  type FormEvent,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type SVGProps,
} from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  ChevronDown,
  Eye,
  EyeOff,
  Gem,
  Loader,
  Lock,
  Mail,
  PartyPopper,
  User,
  X,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useInView,
  type Transition,
  type Variants,
} from 'motion/react';
import confetti from 'canvas-confetti';
import { cn } from '@/utils';

// ─── Confetti ────────────────────────────────────────────────────────────────

type ConfettiApi = { fire: (options?: confetti.Options) => void };
export type ConfettiRef = ConfettiApi | null;

const DEFAULT_CONFETTI_GLOBAL_OPTIONS: confetti.GlobalOptions = {
  resize: true,
  useWorker: true,
};

const Confetti = forwardRef<
  ConfettiRef,
  ComponentPropsWithRef<'canvas'> & {
    options?: confetti.Options;
    globalOptions?: confetti.GlobalOptions;
    manualStart?: boolean;
  }
>((props, ref) => {
  const {
    options,
    globalOptions = DEFAULT_CONFETTI_GLOBAL_OPTIONS,
    manualStart = false,
    ...rest
  } = props;
  const instanceRef = useRef<confetti.CreateTypes | null>(null);

  const canvasRef = useCallback(
    (node: HTMLCanvasElement | null) => {
      if (node !== null) {
        if (instanceRef.current) return;
        instanceRef.current = confetti.create(node, {
          ...globalOptions,
          resize: true,
        });
      } else if (instanceRef.current) {
        instanceRef.current.reset();
        instanceRef.current = null;
      }
    },
    [globalOptions]
  );

  const fire = useCallback(
    (opts = {}) => instanceRef.current?.({ ...options, ...opts }),
    [options]
  );

  const api = useMemo(() => ({ fire }), [fire]);
  useImperativeHandle(ref, () => api, [api]);

  useEffect(() => {
    if (!manualStart) fire();
  }, [manualStart, fire]);

  return <canvas ref={canvasRef} {...rest} />;
});
Confetti.displayName = 'Confetti';

// ─── Text loop ───────────────────────────────────────────────────────────────

type TextLoopProps = {
  children: ReactNode[];
  className?: string;
  interval?: number;
  transition?: Transition;
  variants?: Variants;
  onIndexChange?: (index: number) => void;
  stopOnEnd?: boolean;
};

export function TextLoop({
  children,
  className,
  interval = 2,
  transition = { duration: 0.3 },
  variants,
  onIndexChange,
  stopOnEnd = false,
}: TextLoopProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const items = Children.toArray(children);

  useEffect(() => {
    const intervalMs = interval * 1000;
    const timer = setInterval(() => {
      setCurrentIndex((current) => {
        if (stopOnEnd && current === items.length - 1) {
          clearInterval(timer);
          return current;
        }
        const next = (current + 1) % items.length;
        onIndexChange?.(next);
        return next;
      });
    }, intervalMs);
    return () => clearInterval(timer);
  }, [items.length, interval, onIndexChange, stopOnEnd]);

  const motionVariants: Variants = {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    exit: { y: -20, opacity: 0 },
  };

  return (
    <div className={cn('relative inline-block whitespace-nowrap', className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={currentIndex}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={transition}
          variants={variants || motionVariants}
        >
          {items[currentIndex]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ─── Blur fade ───────────────────────────────────────────────────────────────

type InViewMargin = NonNullable<Parameters<typeof useInView>[1]>['margin'];

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  variant?: Variants;
  duration?: number;
  delay?: number;
  yOffset?: number;
  inView?: boolean;
  inViewMargin?: InViewMargin;
  blur?: string;
}

function BlurFade({
  children,
  className,
  variant,
  duration = 0.4,
  delay = 0,
  yOffset = 6,
  inView = true,
  inViewMargin = '-50px',
  blur = '6px',
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin });
  const isInView = !inView || inViewResult;

  const defaultVariants: Variants = {
    hidden: {
      y: yOffset,
      opacity: 0,
      filter: `blur(${blur})`,
      transition: { duration, ease: 'easeOut' },
    },
    visible: {
      y: -yOffset,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { delay: 0.04 + delay, duration, ease: 'easeOut' },
    },
  };
  const combinedVariants = variant || defaultVariants;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      exit="hidden"
      variants={combinedVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Glass button ────────────────────────────────────────────────────────────

const glassButtonVariants = cva(
  'relative isolate cursor-pointer rounded-full transition-all',
  {
    variants: {
      size: {
        default: 'text-base font-medium',
        sm: 'text-sm font-medium',
        lg: 'text-lg font-medium',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { size: 'default' },
  }
);

const glassButtonTextVariants = cva(
  'glass-button-text relative block select-none tracking-tighter',
  {
    variants: {
      size: {
        default: 'px-6 py-3.5',
        sm: 'px-4 py-2',
        lg: 'px-8 py-4',
        icon: 'flex h-10 w-10 items-center justify-center',
      },
    },
    defaultVariants: { size: 'default' },
  }
);

export interface GlassButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof glassButtonVariants> {
  contentClassName?: string;
}

const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, children, size, contentClassName, onClick, type, ...props }, ref) => {
    const handleWrapperClick = (event: MouseEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement;
      if (target.closest('button')) return;
      event.currentTarget.querySelector('button')?.click();
    };

    return (
      <div
        className={cn(
          'glass-button-wrap relative cursor-pointer rounded-full',
          className
        )}
        onClick={handleWrapperClick}
      >
        <button
          type={type ?? 'button'}
          className={cn('glass-button relative z-10', glassButtonVariants({ size }))}
          ref={ref}
          onClick={onClick}
          {...props}
        >
          <span className={cn(glassButtonTextVariants({ size }), contentClassName)}>
            {children}
          </span>
        </button>
        <div className="glass-button-shadow pointer-events-none rounded-full" />
      </div>
    );
  }
);
GlassButton.displayName = 'GlassButton';

// ─── Ambient background ──────────────────────────────────────────────────────

function GradientBackground() {
  return (
    <>
      <style>
        {`
          @keyframes auth-float-1 {
            0% { transform: translate(0, 0); }
            50% { transform: translate(-10px, 10px); }
            100% { transform: translate(0, 0); }
          }
          @keyframes auth-float-2 {
            0% { transform: translate(0, 0); }
            50% { transform: translate(10px, -10px); }
            100% { transform: translate(0, 0); }
          }
        `}
      </style>
      <svg
        aria-hidden="true"
        width="100%"
        height="100%"
        viewBox="0 0 800 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="absolute left-0 top-0 h-full w-full"
      >
        <defs>
          <linearGradient id="auth-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: 'hsl(var(--chart-3))', stopOpacity: 0.6 }} />
          </linearGradient>
          <linearGradient id="auth-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: 'hsl(var(--chart-4))', stopOpacity: 0.9 }} />
            <stop offset="50%" style={{ stopColor: 'hsl(var(--secondary))', stopOpacity: 0.7 }} />
            <stop offset="100%" style={{ stopColor: 'hsl(var(--chart-1))', stopOpacity: 0.6 }} />
          </linearGradient>
          <radialGradient id="auth-grad-3" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: 'hsl(var(--destructive))', stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: 'hsl(var(--chart-5))', stopOpacity: 0.4 }} />
          </radialGradient>
          <filter id="auth-blur-1" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="35" />
          </filter>
          <filter id="auth-blur-2" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="25" />
          </filter>
          <filter id="auth-blur-3" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="45" />
          </filter>
        </defs>
        <g style={{ animation: 'auth-float-1 20s ease-in-out infinite' }}>
          <ellipse
            cx="200"
            cy="500"
            rx="250"
            ry="180"
            fill="url(#auth-grad-1)"
            filter="url(#auth-blur-1)"
            transform="rotate(-30 200 500)"
          />
          <rect
            x="500"
            y="100"
            width="300"
            height="250"
            rx="80"
            fill="url(#auth-grad-2)"
            filter="url(#auth-blur-2)"
            transform="rotate(15 650 225)"
          />
        </g>
        <g style={{ animation: 'auth-float-2 25s ease-in-out infinite' }}>
          <circle
            cx="650"
            cy="450"
            r="150"
            fill="url(#auth-grad-3)"
            filter="url(#auth-blur-3)"
            opacity="0.7"
          />
          <ellipse
            cx="50"
            cy="150"
            rx="180"
            ry="120"
            fill="hsl(var(--accent))"
            filter="url(#auth-blur-2)"
            opacity="0.8"
          />
        </g>
      </svg>
    </>
  );
}

// ─── Brand marks ─────────────────────────────────────────────────────────────

const GoogleIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    className="h-6 w-6"
  >
    <g fillRule="evenodd" fill="none">
      <g fillRule="nonzero" transform="translate(3, 2)">
        <path
          fill="#4285F4"
          d="M57.8123233,30.1515267 C57.8123233,27.7263183 57.6155321,25.9565533 57.1896408,24.1212666 L29.4960833,24.1212666 L29.4960833,35.0674653 L45.7515771,35.0674653 C45.4239683,37.7877475 43.6542033,41.8844383 39.7213169,44.6372555 L39.6661883,45.0037254 L48.4223791,51.7870338 L49.0290201,51.8475849 C54.6004021,46.7020943 57.8123233,39.1313952 57.8123233,30.1515267"
        />
        <path
          fill="#34A853"
          d="M29.4960833,58.9921667 C37.4599129,58.9921667 44.1456164,56.3701671 49.0290201,51.8475849 L39.7213169,44.6372555 C37.2305867,46.3742596 33.887622,47.5868638 29.4960833,47.5868638 C21.6960582,47.5868638 15.0758763,42.4415991 12.7159637,35.3297782 L12.3700541,35.3591501 L3.26524241,42.4054492 L3.14617358,42.736447 C7.9965904,52.3717589 17.959737,58.9921667 29.4960833,58.9921667"
        />
        <path
          fill="#FBBC05"
          d="M12.7159637,35.3297782 C12.0932812,33.4944915 11.7329116,31.5279353 11.7329116,29.4960833 C11.7329116,27.4640054 12.0932812,25.4976752 12.6832029,23.6623884 L12.6667095,23.2715173 L3.44779955,16.1120237 L3.14617358,16.2554937 C1.14708246,20.2539019 0,24.7439491 0,29.4960833 C0,34.2482175 1.14708246,38.7380388 3.14617358,42.736447 L12.7159637,35.3297782"
        />
        <path
          fill="#EB4335"
          d="M29.4960833,11.4050769 C35.0347044,11.4050769 38.7707997,13.7975244 40.9011602,15.7968415 L49.2255853,7.66898166 C44.1130815,2.91684746 37.4599129,0 29.4960833,0 C17.959737,0 7.9965904,6.62018183 3.14617358,16.2554937 L12.6832029,23.6623884 C15.0758763,16.5505675 21.6960582,11.4050769 29.4960833,11.4050769"
        />
      </g>
    </g>
  </svg>
);

const SIGN_UP_MODAL_STEPS = [
  { message: 'Signing you up...', icon: <Loader className="h-12 w-12 animate-spin text-primary" /> },
  { message: 'Onboarding you...', icon: <Loader className="h-12 w-12 animate-spin text-primary" /> },
  { message: 'Finalizing...', icon: <Loader className="h-12 w-12 animate-spin text-primary" /> },
  { message: 'Welcome Aboard!', icon: <PartyPopper className="h-12 w-12 text-success" /> },
];

const SIGN_IN_MODAL_STEPS = [
  { message: 'Signing you in...', icon: <Loader className="h-12 w-12 animate-spin text-primary" /> },
  { message: 'Verifying your credentials...', icon: <Loader className="h-12 w-12 animate-spin text-primary" /> },
  { message: 'Almost there...', icon: <Loader className="h-12 w-12 animate-spin text-primary" /> },
];

const TEXT_LOOP_INTERVAL = 1.5;
const LOADING_DURATION =
  (SIGN_UP_MODAL_STEPS.length - 1) * TEXT_LOOP_INTERVAL * 1000;
const SIGN_IN_LOADING_DURATION = 1200;

const DefaultLogo = () => (
  <div className="rounded-md bg-primary p-1.5 text-primary-foreground">
    <Gem className="h-4 w-4" />
  </div>
);

// ─── Auth component ──────────────────────────────────────────────────────────

type AuthStep = 'email' | 'password' | 'confirmPassword';

export interface SignUpPayload {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
}

export interface SignInPayload {
  email: string;
  password: string;
}

export interface AuthComponentProps {
  /** `sign-up` collects name/role and confirms the password; `sign-in` is email + password only. */
  mode?: 'sign-up' | 'sign-in';
  /** Brand mark shown beside the wordmark. */
  logo?: ReactNode;
  brandName?: string;
  heading?: string;
  /** Small label shown above the heading on the first step. */
  eyebrow?: string;
  /** Supporting sentence shown under the heading on the first step. */
  description?: string;
  /** Rendered under the form — typically a link to the other auth page. */
  footer?: ReactNode;
  /** When provided, a role picker is shown on the first step (sign-up only). */
  roleOptions?: Array<{ value: string; label: string }>;
  defaultRole?: string;
  onSignUp?: (payload: SignUpPayload) => void | Promise<void>;
  onSignIn?: (payload: SignInPayload) => void | Promise<void>;
  /** Called after a successful sign-up (dismisses the success modal) or sign-in. */
  onSuccess?: () => void;
  successActionLabel?: string;
  onGoogleSignIn?: () => void;
}

export function AuthComponent({
  mode = 'sign-up',
  logo = <DefaultLogo />,
  brandName = 'ChainFlow',
  heading,
  eyebrow,
  description,
  footer,
  roleOptions,
  defaultRole,
  onSignUp,
  onSignIn,
  onSuccess,
  successActionLabel = 'Open dashboard',
  onGoogleSignIn,
}: AuthComponentProps) {
  const isSignIn = mode === 'sign-in';
  const resolvedHeading =
    heading ?? (isSignIn ? 'Welcome back' : 'Create your account');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState(defaultRole ?? roleOptions?.[0]?.value ?? '');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [authStep, setAuthStep] = useState<AuthStep>('email');
  const [modalStatus, setModalStatus] = useState<'closed' | 'loading' | 'error' | 'success'>('closed');
  const [modalErrorMessage, setModalErrorMessage] = useState('');
  const confettiRef = useRef<ConfettiRef>(null);

  const isNameValid = name.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isRoleValid = !roleOptions?.length || role.length > 0;
  const isPasswordValid = isSignIn
    ? password.length >= 6
    : password.length >= 6 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password);
  const canRevealPassword = isSignIn ? password.length > 0 : isPasswordValid;
  const isConfirmPasswordValid = confirmPassword.length >= 6;
  const isFirstStepValid =
    isEmailValid && (isSignIn || (isNameValid && isRoleValid));

  const modalSteps = isSignIn ? SIGN_IN_MODAL_STEPS : SIGN_UP_MODAL_STEPS;
  const loadingModalSteps = isSignIn
    ? modalSteps
    : modalSteps.slice(0, -1);

  const passwordInputRef = useRef<HTMLInputElement>(null);
  const confirmPasswordInputRef = useRef<HTMLInputElement>(null);

  const fireSideCanons = useCallback(() => {
    const fire = confettiRef.current?.fire;
    if (!fire) return;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };
    const particleCount = 50;
    fire({ ...defaults, particleCount, origin: { x: 0, y: 1 }, angle: 60 });
    fire({ ...defaults, particleCount, origin: { x: 1, y: 1 }, angle: 120 });
  }, []);

  const handleFinalSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (modalStatus !== 'closed') return;

    if (isSignIn) {
      if (authStep !== 'password' || !isPasswordValid) return;

      setModalStatus('loading');

      try {
        const minimumLoadingTime = new Promise<void>((resolve) =>
          window.setTimeout(resolve, SIGN_IN_LOADING_DURATION)
        );
        await Promise.all([
          onSignIn?.({ email: email.trim(), password }),
          minimumLoadingTime,
        ]);
        setModalStatus('closed');
        onSuccess?.();
      } catch (error) {
        setModalErrorMessage(
          error instanceof Error
            ? error.message
            : 'Unable to sign in. Please try again.'
        );
        setModalStatus('error');
      }
      return;
    }

    if (authStep !== 'confirmPassword') return;

    if (password !== confirmPassword) {
      setModalErrorMessage('Passwords do not match!');
      setModalStatus('error');
      return;
    }

    setModalStatus('loading');

    try {
      const minimumLoadingTime = new Promise<void>((resolve) =>
        window.setTimeout(resolve, LOADING_DURATION)
      );
      await Promise.all([
        onSignUp?.({
          name: name.trim(),
          email: email.trim(),
          password,
          confirmPassword,
          role,
        }),
        minimumLoadingTime,
      ]);
      setModalStatus('success');
    } catch (error) {
      setModalErrorMessage(
        error instanceof Error ? error.message : 'Something went wrong. Please try again.'
      );
      setModalStatus('error');
    }
  };

  const handleProgressStep = () => {
    if (authStep === 'email') {
      if (isFirstStepValid) setAuthStep('password');
    } else if (authStep === 'password' && !isSignIn) {
      if (isPasswordValid) setAuthStep('confirmPassword');
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    if (isSignIn && authStep === 'password') {
      event.currentTarget.form?.requestSubmit();
      return;
    }
    handleProgressStep();
  };

  const handleGoBack = () => {
    if (authStep === 'confirmPassword') {
      setAuthStep('password');
      setConfirmPassword('');
    } else if (authStep === 'password') {
      setAuthStep('email');
    }
  };

  const closeModal = () => {
    setModalStatus('closed');
    setModalErrorMessage('');
  };

  useEffect(() => {
    let timer: number | undefined;
    if (authStep === 'password') {
      timer = window.setTimeout(() => passwordInputRef.current?.focus(), 500);
    } else if (authStep === 'confirmPassword') {
      timer = window.setTimeout(() => confirmPasswordInputRef.current?.focus(), 500);
    }
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [authStep]);

  useEffect(() => {
    if (modalStatus === 'success') fireSideCanons();
  }, [modalStatus, fireSideCanons]);

  const Modal = () => (
    <AnimatePresence>
      {modalStatus !== 'closed' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={isSignIn ? 'Sign-in status' : 'Sign-up status'}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative mx-2 flex w-full max-w-sm flex-col items-center gap-4 rounded-2xl border-4 border-border bg-card/80 p-8"
          >
            {(modalStatus === 'error' || modalStatus === 'success') && (
              <button
                type="button"
                onClick={closeModal}
                className="absolute right-2 top-2 p-1 text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            )}

            {modalStatus === 'error' && (
              <>
                <AlertCircle className="h-12 w-12 text-destructive" />
                <p className="text-lg font-medium text-foreground">{modalErrorMessage}</p>
                <GlassButton onClick={closeModal} size="sm" className="mt-4">
                  Try Again
                </GlassButton>
              </>
            )}

            {modalStatus === 'loading' && (
              <TextLoop interval={TEXT_LOOP_INTERVAL} stopOnEnd>
                {loadingModalSteps.map((step) => (
                  <div key={step.message} className="flex flex-col items-center gap-4">
                    {step.icon}
                    <p className="text-lg font-medium text-foreground">{step.message}</p>
                  </div>
                ))}
              </TextLoop>
            )}

            {modalStatus === 'success' && (
              <div className="flex flex-col items-center gap-4">
                {modalSteps[modalSteps.length - 1].icon}
                <p className="text-lg font-medium text-foreground">
                  {modalSteps[modalSteps.length - 1].message}
                </p>
                {onSuccess && (
                  <GlassButton
                    size="sm"
                    className="mt-2"
                    onClick={() => {
                      setModalStatus('closed');
                      onSuccess();
                    }}
                  >
                    {successActionLabel}
                  </GlassButton>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background">
      <style>
        {`
          input[type="password"]::-ms-reveal,
          input[type="password"]::-ms-clear {
            display: none !important;
          }
          input[type="password"]::-webkit-credentials-auto-fill-button,
          input[type="password"]::-webkit-strong-password-auto-fill-button {
            display: none !important;
          }
          input:-webkit-autofill,
          input:-webkit-autofill:hover,
          input:-webkit-autofill:focus,
          input:-webkit-autofill:active {
            -webkit-box-shadow: 0 0 0 30px transparent inset !important;
            -webkit-text-fill-color: hsl(var(--foreground)) !important;
            background-color: transparent !important;
            background-clip: content-box !important;
            transition: background-color 5000s ease-in-out 0s !important;
            color: hsl(var(--foreground)) !important;
            caret-color: hsl(var(--foreground)) !important;
          }
          input:autofill {
            background-color: transparent !important;
            background-clip: content-box !important;
            -webkit-text-fill-color: hsl(var(--foreground)) !important;
            color: hsl(var(--foreground)) !important;
          }
          input:-internal-autofill-selected {
            background-color: transparent !important;
            background-image: none !important;
            color: hsl(var(--foreground)) !important;
            -webkit-text-fill-color: hsl(var(--foreground)) !important;
          }
          input:-webkit-autofill::first-line {
            color: hsl(var(--foreground)) !important;
            -webkit-text-fill-color: hsl(var(--foreground)) !important;
          }

          @property --auth-angle-1 {
            syntax: "<angle>";
            inherits: false;
            initial-value: -75deg;
          }
          @property --auth-angle-2 {
            syntax: "<angle>";
            inherits: false;
            initial-value: -45deg;
          }

          .glass-button-wrap {
            --anim-time: 400ms;
            --anim-ease: cubic-bezier(0.25, 1, 0.5, 1);
            --border-width: clamp(1px, 0.0625em, 4px);
            position: relative;
            z-index: 2;
            transform-style: preserve-3d;
            transition: transform var(--anim-time) var(--anim-ease);
          }
          .glass-button-wrap:has(.glass-button:active) {
            transform: rotateX(25deg);
          }
          .glass-button-shadow {
            --shadow-cutoff-fix: 2em;
            position: absolute;
            width: calc(100% + var(--shadow-cutoff-fix));
            height: calc(100% + var(--shadow-cutoff-fix));
            top: calc(0% - var(--shadow-cutoff-fix) / 2);
            left: calc(0% - var(--shadow-cutoff-fix) / 2);
            filter: blur(clamp(2px, 0.125em, 12px));
            transition: filter var(--anim-time) var(--anim-ease);
            pointer-events: none;
            z-index: 0;
          }
          .glass-button-shadow::after {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: 9999px;
            background: linear-gradient(180deg, hsl(var(--foreground) / 20%), hsl(var(--foreground) / 10%));
            width: calc(100% - var(--shadow-cutoff-fix) - 0.25em);
            height: calc(100% - var(--shadow-cutoff-fix) - 0.25em);
            top: calc(var(--shadow-cutoff-fix) - 0.5em);
            left: calc(var(--shadow-cutoff-fix) - 0.875em);
            padding: 0.125em;
            box-sizing: border-box;
            mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
            mask-composite: exclude;
            transition: all var(--anim-time) var(--anim-ease);
            opacity: 1;
          }
          .glass-button {
            -webkit-tap-highlight-color: transparent;
            backdrop-filter: blur(clamp(1px, 0.125em, 4px));
            transition: all var(--anim-time) var(--anim-ease);
            background: linear-gradient(-75deg, hsl(var(--background) / 5%), hsl(var(--background) / 20%), hsl(var(--background) / 5%));
            box-shadow:
              inset 0 0.125em 0.125em hsl(var(--foreground) / 5%),
              inset 0 -0.125em 0.125em hsl(var(--background) / 50%),
              0 0.25em 0.125em -0.125em hsl(var(--foreground) / 20%),
              0 0 0.1em 0.25em inset hsl(var(--background) / 20%),
              0 0 0 0 hsl(var(--background));
          }
          .glass-button:hover {
            transform: scale(0.975);
            backdrop-filter: blur(0.01em);
            box-shadow:
              inset 0 0.125em 0.125em hsl(var(--foreground) / 5%),
              inset 0 -0.125em 0.125em hsl(var(--background) / 50%),
              0 0.15em 0.05em -0.1em hsl(var(--foreground) / 25%),
              0 0 0.05em 0.1em inset hsl(var(--background) / 50%),
              0 0 0 0 hsl(var(--background));
          }
          .glass-button-text {
            color: hsl(var(--foreground) / 90%);
            text-shadow: 0 0.25em 0.05em hsl(var(--foreground) / 10%);
            transition: all var(--anim-time) var(--anim-ease);
          }
          .glass-button:hover .glass-button-text {
            text-shadow: 0.025em 0.025em 0.025em hsl(var(--foreground) / 12%);
          }
          .glass-button-text::after {
            content: "";
            display: block;
            position: absolute;
            width: calc(100% - var(--border-width));
            height: calc(100% - var(--border-width));
            top: calc(0% + var(--border-width) / 2);
            left: calc(0% + var(--border-width) / 2);
            box-sizing: border-box;
            border-radius: 9999px;
            overflow: clip;
            background: linear-gradient(var(--auth-angle-2), transparent 0%, hsl(var(--background) / 50%) 40% 50%, transparent 55%);
            z-index: 3;
            mix-blend-mode: screen;
            pointer-events: none;
            background-size: 200% 200%;
            background-position: 0% 50%;
            transition:
              background-position calc(var(--anim-time) * 1.25) var(--anim-ease),
              --auth-angle-2 calc(var(--anim-time) * 1.25) var(--anim-ease);
          }
          .glass-button:hover .glass-button-text::after {
            background-position: 25% 50%;
          }
          .glass-button:active .glass-button-text::after {
            background-position: 50% 15%;
            --auth-angle-2: -15deg;
          }
          .glass-button::after {
            content: "";
            position: absolute;
            z-index: 1;
            inset: 0;
            border-radius: 9999px;
            width: calc(100% + var(--border-width));
            height: calc(100% + var(--border-width));
            top: calc(0% - var(--border-width) / 2);
            left: calc(0% - var(--border-width) / 2);
            padding: var(--border-width);
            box-sizing: border-box;
            background:
              conic-gradient(
                from var(--auth-angle-1) at 50% 50%,
                hsl(var(--foreground) / 50%) 0%,
                transparent 5% 40%,
                hsl(var(--foreground) / 50%) 50%,
                transparent 60% 95%,
                hsl(var(--foreground) / 50%) 100%
              ),
              linear-gradient(180deg, hsl(var(--background) / 50%), hsl(var(--background) / 50%));
            mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
            mask-composite: exclude;
            transition:
              all var(--anim-time) var(--anim-ease),
              --auth-angle-1 500ms ease;
            box-shadow: inset 0 0 0 calc(var(--border-width) / 2) hsl(var(--background) / 50%);
            pointer-events: none;
          }
          .glass-button:hover::after {
            --auth-angle-1: -125deg;
          }
          .glass-button:active::after {
            --auth-angle-1: -75deg;
          }
          .glass-button-wrap:has(.glass-button:hover) .glass-button-shadow {
            filter: blur(clamp(2px, 0.0625em, 6px));
          }
          .glass-button-wrap:has(.glass-button:hover) .glass-button-shadow::after {
            top: calc(var(--shadow-cutoff-fix) - 0.875em);
            opacity: 1;
          }
          .glass-button-wrap:has(.glass-button:active) .glass-button-shadow {
            filter: blur(clamp(2px, 0.125em, 12px));
          }
          .glass-button-wrap:has(.glass-button:active) .glass-button-shadow::after {
            top: calc(var(--shadow-cutoff-fix) - 0.5em);
            opacity: 0.75;
          }
          .glass-button-wrap:has(.glass-button:active) .glass-button-text {
            text-shadow: 0.025em 0.25em 0.05em hsl(var(--foreground) / 12%);
          }
          .glass-button-wrap:has(.glass-button:active) .glass-button {
            box-shadow:
              inset 0 0.125em 0.125em hsl(var(--foreground) / 5%),
              inset 0 -0.125em 0.125em hsl(var(--background) / 50%),
              0 0.125em 0.125em -0.125em hsl(var(--foreground) / 20%),
              0 0 0.1em 0.25em inset hsl(var(--background) / 20%),
              0 0.225em 0.05em 0 hsl(var(--foreground) / 5%),
              0 0.25em 0 0 hsl(var(--background) / 75%),
              inset 0 0.25em 0.05em 0 hsl(var(--foreground) / 15%);
          }
          @media (hover: none) and (pointer: coarse) {
            .glass-button::after,
            .glass-button:hover::after,
            .glass-button:active::after {
              --auth-angle-1: -75deg;
            }
            .glass-button .glass-button-text::after,
            .glass-button:active .glass-button-text::after {
              --auth-angle-2: -45deg;
            }
          }

          .glass-input-wrap {
            position: relative;
            z-index: 2;
            transform-style: preserve-3d;
            border-radius: 9999px;
          }
          .glass-input {
            display: flex;
            position: relative;
            width: 100%;
            align-items: center;
            gap: 0.5rem;
            border-radius: 9999px;
            padding: 0.25rem;
            -webkit-tap-highlight-color: transparent;
            backdrop-filter: blur(clamp(1px, 0.125em, 4px));
            transition: all 400ms cubic-bezier(0.25, 1, 0.5, 1);
            background: linear-gradient(-75deg, hsl(var(--background) / 5%), hsl(var(--background) / 20%), hsl(var(--background) / 5%));
            box-shadow:
              inset 0 0.125em 0.125em hsl(var(--foreground) / 5%),
              inset 0 -0.125em 0.125em hsl(var(--background) / 50%),
              0 0.25em 0.125em -0.125em hsl(var(--foreground) / 20%),
              0 0 0.1em 0.25em inset hsl(var(--background) / 20%),
              0 0 0 0 hsl(var(--background));
          }
          .glass-input-wrap:focus-within .glass-input {
            backdrop-filter: blur(0.01em);
            box-shadow:
              inset 0 0.125em 0.125em hsl(var(--foreground) / 5%),
              inset 0 -0.125em 0.125em hsl(var(--background) / 50%),
              0 0.15em 0.05em -0.1em hsl(var(--foreground) / 25%),
              0 0 0.05em 0.1em inset hsl(var(--background) / 50%),
              0 0 0 0 hsl(var(--background));
          }
          .glass-input::after {
            content: "";
            position: absolute;
            z-index: 1;
            inset: 0;
            border-radius: 9999px;
            width: calc(100% + clamp(1px, 0.0625em, 4px));
            height: calc(100% + clamp(1px, 0.0625em, 4px));
            top: calc(0% - clamp(1px, 0.0625em, 4px) / 2);
            left: calc(0% - clamp(1px, 0.0625em, 4px) / 2);
            padding: clamp(1px, 0.0625em, 4px);
            box-sizing: border-box;
            background:
              conic-gradient(
                from var(--auth-angle-1) at 50% 50%,
                hsl(var(--foreground) / 50%) 0%,
                transparent 5% 40%,
                hsl(var(--foreground) / 50%) 50%,
                transparent 60% 95%,
                hsl(var(--foreground) / 50%) 100%
              ),
              linear-gradient(180deg, hsl(var(--background) / 50%), hsl(var(--background) / 50%));
            mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
            mask-composite: exclude;
            transition:
              all 400ms cubic-bezier(0.25, 1, 0.5, 1),
              --auth-angle-1 500ms ease;
            box-shadow: inset 0 0 0 calc(clamp(1px, 0.0625em, 4px) / 2) hsl(var(--background) / 50%);
            pointer-events: none;
          }
          .glass-input-wrap:focus-within .glass-input::after {
            --auth-angle-1: -125deg;
          }
          .glass-input-text-area {
            position: absolute;
            inset: 0;
            border-radius: 9999px;
            pointer-events: none;
          }
          .glass-input-text-area::after {
            content: "";
            display: block;
            position: absolute;
            width: calc(100% - clamp(1px, 0.0625em, 4px));
            height: calc(100% - clamp(1px, 0.0625em, 4px));
            top: calc(0% + clamp(1px, 0.0625em, 4px) / 2);
            left: calc(0% + clamp(1px, 0.0625em, 4px) / 2);
            box-sizing: border-box;
            border-radius: 9999px;
            overflow: clip;
            background: linear-gradient(var(--auth-angle-2), transparent 0%, hsl(var(--background) / 50%) 40% 50%, transparent 55%);
            z-index: 3;
            mix-blend-mode: screen;
            pointer-events: none;
            background-size: 200% 200%;
            background-position: 0% 50%;
            transition:
              background-position calc(400ms * 1.25) cubic-bezier(0.25, 1, 0.5, 1),
              --auth-angle-2 calc(400ms * 1.25) cubic-bezier(0.25, 1, 0.5, 1);
          }
          .glass-input-wrap:focus-within .glass-input-text-area::after {
            background-position: 25% 50%;
          }
        `}
      </style>

      <Confetti
        ref={confettiRef}
        manualStart
        className="pointer-events-none fixed left-0 top-0 z-[999] h-full w-full"
      />
      <Modal />

      <div className="fixed left-4 top-4 z-20 flex items-center gap-2 md:left-1/2 md:-translate-x-1/2">
        {logo}
        <h1 className="text-base font-bold text-foreground">{brandName}</h1>
      </div>

      <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden bg-card px-4 py-24">
        <div className="absolute inset-0 z-0">
          <GradientBackground />
        </div>

        <fieldset
          disabled={modalStatus !== 'closed'}
          className="relative z-10 mx-auto flex w-[320px] max-w-full flex-col items-center gap-8 p-4"
        >
          <AnimatePresence mode="wait">
            {authStep === 'email' && (
              <motion.div
                key="email-content"
                initial={{ y: 6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex w-full flex-col items-center gap-4"
              >
                {eyebrow && (
                  <BlurFade delay={0.15}>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {eyebrow}
                    </p>
                  </BlurFade>
                )}
                <BlurFade delay={0.25} className="w-full">
                  <div className="text-center">
                    <p className="text-balance font-serif text-4xl font-light tracking-tight text-foreground sm:text-5xl">
                      {resolvedHeading}
                    </p>
                  </div>
                </BlurFade>
                {description && (
                  <BlurFade delay={0.35}>
                    <p className="max-w-[300px] text-center text-sm font-medium leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </BlurFade>
                )}
                <BlurFade delay={0.5}>
                  <p className="text-sm font-medium text-muted-foreground">
                    {isSignIn ? 'Sign in with' : 'Continue with'}
                  </p>
                </BlurFade>
                <BlurFade delay={0.75} className="w-full">
                  <div className="flex w-full items-center justify-center gap-4">
                    <GlassButton
                      contentClassName="flex items-center justify-center gap-2"
                      size="sm"
                      onClick={onGoogleSignIn}
                      aria-label="Continue with Google"
                    >
                      <GoogleIcon />
                      <span className="font-semibold text-foreground">Google</span>
                    </GlassButton>
                  </div>
                </BlurFade>
                <BlurFade delay={1} className="w-full">
                  <div className="flex w-full items-center gap-2 py-2">
                    <hr className="w-full border-border" />
                    <span className="text-xs font-semibold text-muted-foreground">OR</span>
                    <hr className="w-full border-border" />
                  </div>
                </BlurFade>
              </motion.div>
            )}

            {authStep === 'password' && (
              <motion.div
                key="password-title"
                initial={{ y: 6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex w-full flex-col items-center gap-4 text-center"
              >
                <BlurFade delay={0} className="w-full">
                  <div className="text-center">
                    <p className="text-balance font-serif text-4xl font-light tracking-tight text-foreground sm:text-5xl">
                      {isSignIn ? 'Enter your password' : 'Create your password'}
                    </p>
                  </div>
                </BlurFade>
                <BlurFade delay={0.25}>
                  <p className="max-w-[300px] text-sm font-medium text-muted-foreground">
                    {isSignIn ? (
                      <>
                        Signing in as{' '}
                        <span className="break-all font-semibold text-foreground">
                          {email}
                        </span>
                      </>
                    ) : (
                      'At least 6 characters with uppercase, lowercase, and number.'
                    )}
                  </p>
                </BlurFade>
              </motion.div>
            )}

            {authStep === 'confirmPassword' && (
              <motion.div
                key="confirm-title"
                initial={{ y: 6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex w-full flex-col items-center gap-4 text-center"
              >
                <BlurFade delay={0} className="w-full">
                  <div className="text-center">
                    <p className="text-balance font-serif text-4xl font-light tracking-tight text-foreground sm:text-5xl">
                      One last step
                    </p>
                  </div>
                </BlurFade>
                <BlurFade delay={0.25}>
                  <p className="text-sm font-medium text-muted-foreground">
                    Confirm your password to continue
                  </p>
                </BlurFade>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleFinalSubmit} className="w-full space-y-5">
            <AnimatePresence>
              {authStep === 'email' && (
                <motion.div
                  key="first-step-fields"
                  exit={{ opacity: 0, filter: 'blur(4px)' }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="w-full space-y-4"
                >
                  {!isSignIn && (
                    <BlurFade delay={1} className="w-full">
                      <div className="glass-input-wrap w-full">
                        <div className="glass-input min-h-12">
                          <span className="glass-input-text-area" />
                          <div className="relative z-10 flex w-10 flex-shrink-0 items-center justify-center pl-2">
                            <User className="h-5 w-5 flex-shrink-0 text-foreground/80" />
                          </div>
                          <input
                            type="text"
                            aria-label="Full name"
                            placeholder="Full Name"
                            autoComplete="name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            onKeyDown={handleKeyDown}
                            className="relative z-10 h-full w-0 flex-grow bg-transparent pr-2 text-foreground placeholder:text-foreground/60 focus:outline-none"
                          />
                        </div>
                      </div>
                    </BlurFade>
                  )}

                  <BlurFade delay={isSignIn ? 1 : 1.25} className="w-full">
                    <div className="glass-input-wrap w-full">
                      <div className="glass-input min-h-12">
                        <span className="glass-input-text-area" />
                        <div className="relative z-10 flex w-10 flex-shrink-0 items-center justify-center pl-2">
                          <Mail className="h-5 w-5 flex-shrink-0 text-foreground/80" />
                        </div>
                        <input
                          type="email"
                          aria-label="Email"
                          placeholder="Email address"
                          autoComplete="email"
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          onKeyDown={handleKeyDown}
                          className="relative z-10 h-full w-0 flex-grow bg-transparent pr-2 text-foreground placeholder:text-foreground/60 focus:outline-none"
                        />
                        <div
                          className={cn(
                            'relative z-10 flex-shrink-0 overflow-hidden transition-all duration-300 ease-in-out',
                            isFirstStepValid ? 'w-10 pr-1' : 'w-0'
                          )}
                        >
                          <GlassButton
                            onClick={handleProgressStep}
                            size="icon"
                            aria-label="Continue with email"
                            contentClassName="text-foreground/80 hover:text-foreground"
                          >
                            <ArrowRight className="h-5 w-5" />
                          </GlassButton>
                        </div>
                      </div>
                    </div>
                  </BlurFade>

                  {!isSignIn && roleOptions && roleOptions.length > 0 && (
                    <BlurFade delay={1.5} className="w-full">
                      <div className="relative w-full pt-4">
                        <label className="absolute left-4 top-0 z-10 text-xs font-semibold text-muted-foreground">
                          Role
                        </label>
                        <div className="glass-input-wrap w-full">
                          <div className="glass-input min-h-12">
                            <span className="glass-input-text-area" />
                            <div className="relative z-10 flex w-10 flex-shrink-0 items-center justify-center pl-2">
                              <Briefcase className="h-5 w-5 flex-shrink-0 text-foreground/80" />
                            </div>
                            <select
                              aria-label="Role"
                              value={role}
                              onChange={(event) => setRole(event.target.value)}
                              className="relative z-10 h-full min-h-9 w-0 flex-grow appearance-none bg-transparent text-sm text-foreground focus:outline-none"
                            >
                              {roleOptions.map((option) => (
                                <option
                                  key={option.value}
                                  value={option.value}
                                  className="bg-card text-card-foreground"
                                >
                                  {option.label}
                                </option>
                              ))}
                            </select>
                            <div className="relative z-10 flex w-8 flex-shrink-0 items-center justify-center pr-1">
                              <ChevronDown className="h-4 w-4 text-foreground/60" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </BlurFade>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {authStep === 'password' && (
                <BlurFade key="password-field" className="w-full">
                  <div className="relative w-full">
                    <AnimatePresence>
                      {password.length > 0 && (
                        <motion.div
                          initial={{ y: -10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          className="absolute -top-6 left-4 z-10"
                        >
                          <label className="text-xs font-semibold text-muted-foreground">
                            Password
                          </label>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="glass-input-wrap w-full">
                      <div className="glass-input min-h-12">
                        <span className="glass-input-text-area" />
                        <div className="relative z-10 flex w-10 flex-shrink-0 items-center justify-center pl-2">
                          {canRevealPassword ? (
                            <button
                              type="button"
                              aria-label="Toggle password visibility"
                              onClick={() => setShowPassword(!showPassword)}
                              className="rounded-full p-2 text-foreground/80 transition-colors hover:text-foreground"
                            >
                              {showPassword ? (
                                <EyeOff className="h-5 w-5" />
                              ) : (
                                <Eye className="h-5 w-5" />
                              )}
                            </button>
                          ) : (
                            <Lock className="h-5 w-5 flex-shrink-0 text-foreground/80" />
                          )}
                        </div>
                        <input
                          ref={passwordInputRef}
                          type={showPassword ? 'text' : 'password'}
                          aria-label="Password"
                          placeholder="Password"
                          autoComplete={isSignIn ? 'current-password' : 'new-password'}
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          onKeyDown={handleKeyDown}
                          className="relative z-10 h-full w-0 flex-grow bg-transparent text-foreground placeholder:text-foreground/60 focus:outline-none"
                        />
                        <div
                          className={cn(
                            'relative z-10 flex-shrink-0 overflow-hidden transition-all duration-300 ease-in-out',
                            isPasswordValid ? 'w-10 pr-1' : 'w-0'
                          )}
                        >
                          <GlassButton
                            type={isSignIn ? 'submit' : 'button'}
                            onClick={isSignIn ? undefined : handleProgressStep}
                            size="icon"
                            aria-label={isSignIn ? 'Sign in' : 'Submit password'}
                            contentClassName="text-foreground/80 hover:text-foreground"
                          >
                            <ArrowRight className="h-5 w-5" />
                          </GlassButton>
                        </div>
                      </div>
                    </div>
                  </div>
                  {isSignIn && (
                    <p className="mt-3 text-xs text-muted-foreground">
                      Password resets are handled by your administrator.
                    </p>
                  )}
                  <BlurFade inView delay={0.2}>
                    <button
                      type="button"
                      onClick={handleGoBack}
                      className="mt-4 flex items-center gap-2 text-sm text-foreground/70 transition-colors hover:text-foreground"
                    >
                      <ArrowLeft className="h-4 w-4" /> Go back
                    </button>
                  </BlurFade>
                </BlurFade>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {authStep === 'confirmPassword' && (
                <BlurFade key="confirm-password-field" className="w-full">
                  <div className="relative w-full">
                    <AnimatePresence>
                      {confirmPassword.length > 0 && (
                        <motion.div
                          initial={{ y: -10, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.3 }}
                          className="absolute -top-6 left-4 z-10"
                        >
                          <label className="text-xs font-semibold text-muted-foreground">
                            Confirm Password
                          </label>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="glass-input-wrap w-full">
                      <div className="glass-input min-h-12">
                        <span className="glass-input-text-area" />
                        <div className="relative z-10 flex w-10 flex-shrink-0 items-center justify-center pl-2">
                          {isConfirmPasswordValid ? (
                            <button
                              type="button"
                              aria-label="Toggle confirm password visibility"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="rounded-full p-2 text-foreground/80 transition-colors hover:text-foreground"
                            >
                              {showConfirmPassword ? (
                                <EyeOff className="h-5 w-5" />
                              ) : (
                                <Eye className="h-5 w-5" />
                              )}
                            </button>
                          ) : (
                            <Lock className="h-5 w-5 flex-shrink-0 text-foreground/80" />
                          )}
                        </div>
                        <input
                          ref={confirmPasswordInputRef}
                          type={showConfirmPassword ? 'text' : 'password'}
                          aria-label="Confirm password"
                          placeholder="Confirm Password"
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(event) => setConfirmPassword(event.target.value)}
                          className="relative z-10 h-full w-0 flex-grow bg-transparent text-foreground placeholder:text-foreground/60 focus:outline-none"
                        />
                        <div
                          className={cn(
                            'relative z-10 flex-shrink-0 overflow-hidden transition-all duration-300 ease-in-out',
                            isConfirmPasswordValid ? 'w-10 pr-1' : 'w-0'
                          )}
                        >
                          <GlassButton
                            type="submit"
                            size="icon"
                            aria-label="Finish sign-up"
                            contentClassName="text-foreground/80 hover:text-foreground"
                          >
                            <ArrowRight className="h-5 w-5" />
                          </GlassButton>
                        </div>
                      </div>
                    </div>
                  </div>
                  <BlurFade inView delay={0.2}>
                    <button
                      type="button"
                      onClick={handleGoBack}
                      className="mt-4 flex items-center gap-2 text-sm text-foreground/70 transition-colors hover:text-foreground"
                    >
                      <ArrowLeft className="h-4 w-4" /> Go back
                    </button>
                  </BlurFade>
                </BlurFade>
              )}
            </AnimatePresence>
          </form>

          {footer && <div className="pt-1 text-center">{footer}</div>}
        </fieldset>
      </div>
    </div>
  );
}

export default AuthComponent;

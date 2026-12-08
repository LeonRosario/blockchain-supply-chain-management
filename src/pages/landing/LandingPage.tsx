import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Boxes,
  CheckCircle2,
  Link2,
  Package,
  QrCode,
  Route,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
  Warehouse,
  Workflow,
} from 'lucide-react';
import { Button, Card, CardContent } from '@/components/ui';
import TextLoop from '@/components/ui/TextLoop';
import ChainDealSection from '@/components/landing/ChainDealSection';
import ChainFlowHero from '@/components/landing/ChainFlowHero';
import { FadeIn, StaggerItem, StaggerList } from '@/components/motion';
import { useAuth } from '@/hooks';

const originFeatures = [
  {
    icon: Route,
    title: 'Complete Traceability',
    description:
      'Follow each product from manufacturing through warehousing and transit, with every custody change recorded in one timeline.',
    tile: 'bg-brand-soft text-accent-foreground',
  },
  {
    icon: ShieldCheck,
    title: 'Blockchain Security',
    description:
      'Inspect blockchain transaction references and verify product records against a connected on-chain service.',
    tile: 'bg-mint-soft text-success',
  },
  {
    icon: BadgeCheck,
    title: 'Verified Authenticity',
    description:
      'Scan a QR code or enter a product ID to check authenticity — confirmed only when the blockchain service explicitly verifies it.',
    tile: 'bg-sun-soft text-warning',
  },
];

const capabilities = [
  {
    icon: Package,
    title: 'Product registry',
    description:
      'Register products, batches, SKUs, and manufacturing details in one searchable catalog.',
    tile: 'bg-brand-soft text-accent-foreground',
  },
  {
    icon: Truck,
    title: 'Shipment tracking',
    description:
      'Create shipments, move them through tracking stages, and keep a complete delivery history.',
    tile: 'bg-sky-soft text-info',
  },
  {
    icon: Warehouse,
    title: 'Warehouse & inventory',
    description:
      'Monitor stock by facility, flag low inventory, and record every movement with an audit trail.',
    tile: 'bg-sun-soft text-warning',
  },
  {
    icon: Link2,
    title: 'Blockchain records',
    description:
      'Inspect transaction references and verify products when a blockchain service is connected.',
    tile: 'bg-orchid-soft text-accent-foreground',
  },
  {
    icon: ScanLine,
    title: 'QR verification',
    description:
      'Scan a product QR code with a camera or upload an image to check an identifier.',
    tile: 'bg-mint-soft text-success',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description:
      'Review shipment throughput, stock distribution, and verification activity in one view.',
    tile: 'bg-lemon-soft text-warning',
  },
];

const roles = [
  { name: 'Manufacturers', icon: Boxes },
  { name: 'Distributors', icon: Truck },
  { name: 'Warehouse teams', icon: Warehouse },
  { name: 'Retailers', icon: Package },
  { name: 'Customers', icon: Users },
];

const verificationStates = [
  {
    label: 'Blockchain verified',
    detail: 'An explicit on-chain confirmation was returned.',
    tone: 'border-success/15 bg-mint-soft text-success',
    icon: CheckCircle2,
  },
  {
    label: 'Verification unavailable',
    detail: 'No result was received — never shown as verified.',
    tone: 'border-warning/15 bg-sun-soft text-warning',
    icon: ShieldCheck,
  },
  {
    label: 'Not verified',
    detail: 'The service responded without confirming authenticity.',
    tone: 'border-danger/15 bg-danger/10 text-danger',
    icon: ShieldCheck,
  },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="overflow-x-clip bg-card text-foreground">
      {/* Hero */}
      <ChainFlowHero />

      {/* From origin to destination */}
      <section
        id="origin-to-destination"
        className="relative scroll-mt-24 overflow-hidden border-b border-border bg-cream px-4 py-20 sm:px-6 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-brand-soft/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sun-soft/70 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-muted-foreground">One connected journey</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
              From Origin to Destination.{' '}
              <span className="font-serif-accent font-normal text-brand">
                Every Step Verified.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Track products, monitor shipments, manage inventory, and verify ownership
              through one connected blockchain-powered platform.
            </p>
          </FadeIn>

          <StaggerList className="mt-12 grid gap-4 md:grid-cols-3">
            {originFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <StaggerItem key={feature.title} className="h-full">
                  <Card className="card-hover h-full overflow-hidden border-border">
                    <CardContent className="flex h-full flex-col p-6 sm:p-7">
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${feature.tile}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-semibold">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerList>
        </div>
      </section>

      {/* Roles */}
      <section className="px-4 pb-16 pt-12 sm:px-6 lg:pb-20 lg:pt-16">
        <FadeIn className="mx-auto max-w-6xl">
          <div className="rounded-3xl border border-border bg-cream px-5 py-7 sm:px-8">
            <p className="text-center font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Built for every step of the chain
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2.5">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <span
                    key={role.name}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold shadow-soft transition-colors hover:border-brand/30 hover:bg-brand-soft/50"
                  >
                    <Icon className="h-4 w-4 text-accent-foreground" />
                    {role.name}
                  </span>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Four moves, dealt into place */}
      <ChainDealSection />

      {/* Capabilities */}
      <section id="capabilities" className="scroll-mt-24 px-4 pb-20 sm:px-6 lg:pb-28">
        <div className="mx-auto max-w-6xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-muted-foreground">Everything in one workspace</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
              One workspace for the{' '}
              <span className="font-serif-accent font-normal text-brand">full supply chain</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Replace scattered spreadsheets and disconnected tools with a single,
              role-aware platform.
            </p>
          </FadeIn>

          <StaggerList className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <StaggerItem key={capability.title} className="h-full">
                  <Card className="card-hover h-full overflow-hidden border-border">
                    <CardContent className="flex h-full flex-col p-6">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${capability.tile}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-display text-lg font-semibold">{capability.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {capability.description}
                      </p>
                    </CardContent>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerList>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 border-y border-border bg-cream px-4 py-20 sm:px-6 lg:py-28"
      >
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <p className="eyebrow text-muted-foreground">How verification works</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
              A QR code identifies.{' '}
              <span className="font-serif-accent font-normal text-brand">The chain confirms.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              A QR code or product ID identifies the product. Authenticity is then
              checked separately against the blockchain service — scanning alone never
              proves a product is genuine.
            </p>

            <ol className="mt-8 space-y-5">
              {[
                {
                  title: 'Locate the product identifier',
                  detail:
                    'Scan the QR code or enter the product ID printed on the label.',
                },
                {
                  title: 'Check the blockchain service',
                  detail:
                    'The backend looks up the product and returns an explicit verification status.',
                },
                {
                  title: 'Read the result carefully',
                  detail:
                    'Only an explicit on-chain confirmation is shown as verified. Unavailable is never treated as success.',
                },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand-soft font-mono text-xs font-medium text-accent-foreground">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="font-display font-semibold">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <Button asChild className="mt-8">
              <Link to="/verify">
                <ScanLine className="h-4 w-4" />
                Try public verification
              </Link>
            </Button>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="rounded-[2rem] border border-border bg-card p-5 shadow-card sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-soft text-success">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold">Clear verification states</p>
                  <p className="text-xs text-muted-foreground">
                    No ambiguous “probably authentic” results
                  </p>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {verificationStates.map((state) => {
                  const Icon = state.icon;
                  return (
                    <div
                      key={state.label}
                      className={`flex items-start gap-3 rounded-2xl border p-4 ${state.tone}`}
                    >
                      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                      <div>
                        <p className="text-sm font-bold">{state.label}</p>
                        <p className="mt-0.5 text-xs leading-relaxed opacity-85">{state.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                Demo accounts and sample records are labelled throughout the application.
                They are not presented as blockchain-verified data.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 sm:px-6 lg:py-20">
        <FadeIn className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center text-cream shadow-float sm:px-12 lg:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-sun/20 blur-3xl"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-cream/75">
                <Sparkles className="h-3.5 w-3.5 text-sun" />
                Start with a clear trail
              </span>
              <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl lg:text-5xl">
                Ready to make your supply chain{' '}
                <span className="font-serif-accent font-normal text-sun">traceable?</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-cream/70 sm:text-base">
                Create an account to manage products, shipments, inventory, and verification
                from one dashboard.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                {isAuthenticated ? (
                  <Button asChild size="lg">
                    <Link to="/dashboard">
                      Go to dashboard
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                ) : (
                  <Button asChild size="lg">
                    <Link to="/auth/register">
                      Get started
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                )}
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-cream/20 bg-cream/5 text-cream shadow-none hover:border-cream/35 hover:bg-cream/10 hover:text-cream"
                >
                  <Link to="/verify">
                    <QrCode className="h-4 w-4" />
                    Verify a product
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-cream">
        <div className="relative overflow-hidden border-b border-border/70 bg-ink-solid">
          <TextLoop
            text="Every link, verified"
            shape="line"
            speed={70}
            direction="forward"
            separator="✦"
            tilt={-2.5}
            fontSize={46}
            fontWeight={800}
            letterSpacing={2}
            uppercase
            color="#120a0b"
            ribbon
            ribbonColor="#9886fe"
            ribbonWidth={86}
            edgeFade={0.12}
            pauseOnHover
            className="text-loop--footer"
          />
        </div>
        <div className="px-4 py-10 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sun text-ink-solid">
                  <Workflow className="h-4 w-4" />
                </span>
                ChainFlow
              </p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
                Blockchain results are only shown when a live verification service confirms
                them.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              <Link to="/verify" className="text-muted-foreground transition-colors hover:text-foreground">
                Verify product
              </Link>
              <Link to="/auth/login" className="text-muted-foreground transition-colors hover:text-foreground">
                Sign in
              </Link>
              <Link to="/auth/register" className="text-muted-foreground transition-colors hover:text-foreground">
                Create account
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

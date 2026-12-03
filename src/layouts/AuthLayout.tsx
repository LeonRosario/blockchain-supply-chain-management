import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  Link2,
  ShieldCheck,
  Sparkles,
  Truck,
  Workflow,
} from 'lucide-react';
import { ThemeToggle } from '@/components/common';

interface AuthLayoutProps {
  children: ReactNode;
}

const NETWORK_NODES: Array<{ x: number; y: number }> = [
  { x: 10, y: 18 },
  { x: 28, y: 10 },
  { x: 46, y: 24 },
  { x: 62, y: 12 },
  { x: 80, y: 22 },
  { x: 90, y: 42 },
  { x: 72, y: 48 },
  { x: 54, y: 42 },
  { x: 38, y: 52 },
  { x: 20, y: 44 },
  { x: 12, y: 68 },
  { x: 30, y: 74 },
  { x: 48, y: 66 },
  { x: 66, y: 72 },
  { x: 84, y: 62 },
  { x: 92, y: 80 },
  { x: 70, y: 88 },
  { x: 50, y: 86 },
  { x: 32, y: 92 },
  { x: 14, y: 86 },
];

const NETWORK_LINKS: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [1, 9],
  [2, 7],
  [3, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 0],
  [8, 11],
  [9, 10],
  [10, 11],
  [11, 12],
  [12, 13],
  [13, 14],
  [14, 5],
  [12, 17],
  [13, 16],
  [16, 17],
  [17, 18],
  [18, 19],
  [19, 10],
  [14, 15],
  [15, 16],
  [8, 12],
  [7, 13],
];

const FEATURES = [
  {
    icon: Link2,
    title: 'Recorded at every step',
    description:
      'Products, shipments, and custody changes stay in an auditable trail.',
    tile: 'bg-brand-soft text-accent-foreground',
  },
  {
    icon: ShieldCheck,
    title: 'Verification, not decoration',
    description:
      'A product is only marked verified when the blockchain service confirms it.',
    tile: 'bg-mint-soft text-success',
  },
  {
    icon: Truck,
    title: 'Built for handoffs',
    description:
      'Follow goods from manufacturer to distributor to retailer without losing context.',
    tile: 'bg-sky-soft text-info',
  },
];

function NetworkBackdrop() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
      >
        {NETWORK_LINKS.map(([from, to], index) => {
          const start = NETWORK_NODES[from];
          const end = NETWORK_NODES[to];
          if (!start || !end) return null;
          return (
            <motion.path
              key={`${from}-${to}`}
              d={`M ${start.x} ${start.y} L ${end.x} ${end.y}`}
              stroke="hsl(var(--primary))"
              strokeWidth={0.16}
              initial={reduce ? { opacity: 0.2 } : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.2 }}
              transition={{
                duration: 1.4,
                delay: reduce ? 0 : index * 0.03,
                ease: 'easeOut',
              }}
            />
          );
        })}
      </svg>

      {NETWORK_NODES.map((node, index) => (
        <motion.span
          key={`${node.x}-${node.y}`}
          className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/70 shadow-[0_0_12px_hsl(var(--primary)/0.35)]"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
          animate={
            reduce
              ? undefined
              : { opacity: [0.25, 0.9, 0.25], scale: [1, 1.35, 1] }
          }
          transition={{
            duration: 4.5 + (index % 5),
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.22,
          }}
        />
      ))}
    </div>
  );
}

function AuthHero() {
  const reduce = useReducedMotion();

  return (
    <aside className="relative hidden overflow-hidden border-r border-border bg-cream text-foreground lg:flex lg:flex-col">
      {/* Ambient pastel accents */}
      <div
        aria-hidden="true"
        className="absolute -left-28 top-1/4 h-96 w-96 rounded-full bg-brand-soft blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-sun-soft blur-3xl"
      />
      <NetworkBackdrop />

      <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-14">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
            aria-label="ChainFlow home"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/5 bg-sun text-ink-solid shadow-[0_10px_22px_-12px_rgb(255_216_111_/_0.95)]">
              <Workflow className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-semibold tracking-tight">ChainFlow</span>
              <span className="mt-1 font-mono text-[8px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Supply chain OS
              </span>
            </span>
          </Link>

          <div className="mt-14 max-w-md">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-foreground shadow-soft">
              <Sparkles className="h-3.5 w-3.5 text-warning" />
              Blockchain-backed traceability
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] xl:text-[3.4rem]">
              Every product,
              <br />
              <span className="font-serif-accent font-normal text-brand">
                accounted for.
              </span>
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground xl:text-base">
              A single workspace for product records, shipment tracking, custody
              handoffs, and blockchain verification reference checks.
            </p>
          </div>

          <ul className="mt-10 space-y-3">
            {FEATURES.map((feature, index) => (
              <motion.li
                key={feature.title}
                initial={reduce ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.15 + index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex gap-3.5 rounded-2xl border border-border bg-card/80 p-3.5 shadow-soft backdrop-blur-sm"
              >
                <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${feature.tile}`}>
                  <feature.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-sm font-semibold">{feature.title}</p>
                  <p className="mt-0.5 max-w-sm text-xs leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-card/85 p-4 shadow-soft backdrop-blur-md">
          <p className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Custody flow
          </p>
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold">
            <span className="rounded-xl border border-brand/20 bg-brand-soft px-2.5 py-1.5 text-accent-foreground">
              Manufacturer
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-brand/70 to-sky/60" />
            <span className="rounded-xl border border-sky/30 bg-sky-soft px-2.5 py-1.5 text-info">
              Distributor
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-sky/60 to-sun/70" />
            <span className="rounded-xl border border-sun/50 bg-sun-soft px-2.5 py-1.5 text-warning">
              Retailer
            </span>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
            Each handoff can carry its own record. Trust comes from the recorded
            trail, not from the interface.
          </p>
        </div>
      </div>
    </aside>
  );
}

/**
 * Split auth shell: animated supply-chain hero on desktop, focused form on the
 * right. Auth logic, routing, and redirects stay in the page components.
 */
export default function AuthLayout({ children }: AuthLayoutProps) {
  const reduce = useReducedMotion();

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_0.95fr]">
      <AuthHero />

      <div className="relative flex min-h-screen flex-col overflow-hidden">
        <div
          aria-hidden="true"
          className="surface-grid pointer-events-none absolute inset-0 opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-soft/80 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-sun-soft/80 blur-3xl"
        />

        <header className="relative z-10 flex shrink-0 items-center justify-between px-4 py-4 sm:px-6">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 rounded-xl py-1 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Back to ChainFlow home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink/5 bg-sun text-ink-solid shadow-soft lg:hidden">
              <Workflow className="h-4 w-4" />
            </span>
            <ArrowLeft
              className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Back to home</span>
            <span className="sm:hidden">Home</span>
          </Link>
          <ThemeToggle />
        </header>

        <main className="relative z-10 flex flex-1 items-center justify-center px-4 pb-10 pt-2 sm:px-6">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md"
          >
            {children}
          </motion.div>
        </main>

        <p className="relative z-10 px-6 pb-6 text-center text-[11px] leading-relaxed text-muted-foreground">
          Blockchain records can support an authenticity check, but only a live
          verification response confirms a product.
        </p>
      </div>
    </div>
  );
}

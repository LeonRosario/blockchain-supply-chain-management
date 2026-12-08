import { BadgeCheck, Package, ShieldCheck, Truck } from 'lucide-react';
import { CardDeal, type DealCard } from '@/components/ui/card-deal';

const steps = [
  {
    title: 'Register',
    line: 'Log products, batches, and SKUs in one searchable catalog.',
    icon: Package,
  },
  {
    title: 'Ship',
    line: 'Move every shipment through each stage with a live trail.',
    icon: Truck,
  },
  {
    title: 'Verify',
    line: 'Confirm authenticity against the blockchain service.',
    icon: ShieldCheck,
  },
  {
    title: 'Deliver',
    line: 'Close the loop with a verified handover at the door.',
    icon: BadgeCheck,
  },
];

const cards: DealCard[] = steps.map((step, index) => {
  const Icon = step.icon;

  return {
    label: `${step.title}: ${step.line}`,
    content: (
      <div
        aria-hidden="true"
        className="h-full w-full bg-[var(--deal-bg,#fff)] text-[var(--deal-ink,#14161B)] [container-type:size]"
      >
        <div className="flex h-full flex-col justify-between p-[7cqw]">
          <div className="flex items-start justify-between gap-3">
            <span className="font-mono text-[clamp(9px,2.6cqw,14px)] font-medium uppercase tracking-[0.18em] text-[var(--deal-mute,#6B6F77)]">
              0{index + 1} / ChainFlow
            </span>
            <span className="flex size-[clamp(36px,10cqw,56px)] shrink-0 items-center justify-center rounded-[clamp(10px,2.4cqw,18px)] bg-sun text-ink-solid">
              <Icon className="size-[clamp(18px,5cqw,28px)]" />
            </span>
          </div>
          <div>
            <span className="block text-[clamp(28px,9cqw,64px)] font-semibold leading-[0.95] tracking-[-0.04em]">
              {step.title}
            </span>
            <span className="mt-[3cqw] block max-w-[82%] text-[clamp(12px,3.6cqw,20px)] leading-[1.35] text-[var(--deal-mute,#6B6F77)]">
              {step.line}
            </span>
          </div>
        </div>
      </div>
    ),
  };
});

/**
 * ChainDealSection — a pinned, scroll-driven card deal that turns the four main
 * supply-chain moves into a physical sequence on the landing page.
 */
export default function ChainDealSection() {
  return (
    <>
      <CardDeal
        cards={cards}
        columns={2}
        aspect={0.6}
        radius={26}
        length={3.6}
        tint="#9886fe"
        tintInk="#ffffff"
        curl={100}
        headroom={0.18}
        footroom={0.14}
        className="bg-[#14161B]"
      >
        {/* Night band */}
        <div className="absolute inset-0 bg-[#14161B]" />

        {/* A lilac bloom rises from below as the cards land */}
        <div
          className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
          style={{
            opacity: 'calc(0.08 + var(--form) * 0.92)',
            translate: '0 calc((1 - var(--form)) * 18svh)',
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#f4f0ff_0%,#d8ccff_16%,#a996ff_32%,#7c63f0_46%,#3f2f9e_64%,#18123a_82%,transparent_96%)]" />
        </div>

        {/* Fade the pinned screen into the white page below */}
        <div
          className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.1)_25%,rgba(255,255,255,0.4)_55%,rgba(255,255,255,0.85)_82%,#fff_100%)]"
          style={{ opacity: 'clamp(0, (var(--form) - 0.6) * 2.5, 1)' }}
        />

        {/* Intro line, lifted and blurred away as the first card starts to rise */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[6svh] text-center">
          <div
            style={{
              opacity: 'clamp(0, 1 - (var(--p) - 0.01) * 11, 1)',
              translate: '0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)',
              filter: 'blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))',
            }}
          >
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
              The chain, in four moves
            </p>
            <h2 className="mt-5 text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-balance text-white">
              Every link,
              <span className="block text-white/55">dealt into place.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/50 sm:text-base">
              Scroll to follow one shipment from origin to door.
            </p>
          </div>
        </div>
      </CardDeal>

      {/* Closing beat before the capabilities section */}
      <div className="bg-card px-4 pb-16 pt-4 text-center sm:px-6">
        <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
          All four, dealt.{' '}
          <span className="font-serif-accent font-normal text-brand">Point at the chain.</span>
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Move your pointer across the grid to see the light follow.
        </p>
      </div>
    </>
  );
}

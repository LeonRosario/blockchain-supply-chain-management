import Provably from '@/components/ui/provably';
import type { ProvablyCredential } from '@/components/ui/provably';
import { useAuth } from '@/hooks';

const RECORDS: ProvablyCredential[] = [
  {
    title: 'Arabica Coffee',
    recipient: 'Rotterdam DC',
    accent: '#7d6cf5',
    icon: 'box',
    skills: ['Lot CF-118', 'Fairtrade', 'EUDR ready'],
  },
  {
    title: 'Cold-chain Pharma',
    recipient: 'Singapore Hub',
    accent: '#3d6ff0',
    icon: 'truck',
    skills: ['Lot CF-042', '2–8 °C', 'GDP compliant'],
  },
  {
    title: 'Organic Cotton',
    recipient: 'Hamburg Port',
    accent: '#a24ee8',
    icon: 'warehouse',
    skills: ['Bale CF-077', 'GOTS certified', 'Origin: India'],
  },
];

/**
 * ProvablyHero — the ChainFlow landing hero. It uses the interactive passport stack and
 * verification wave from the Provably component, adapted to supply-chain records.
 */
export default function ProvablyHero() {
  const { isAuthenticated } = useAuth();

  const primary = isAuthenticated
    ? { label: 'Open dashboard', href: '/dashboard' }
    : { label: 'Start tracking', href: '/auth/register' };

  return (
    <Provably
      chrome={false}
      brand={{ name: 'ChainFlow', href: '/' }}
      navLinks={[
        { label: 'Platform', href: '#origin-to-destination' },
        { label: 'Capabilities', href: '#capabilities' },
        { label: 'Verification', href: '/verify' },
        { label: 'How it works', href: '#how-it-works' },
      ]}
      navCta={{ label: 'Get started', href: '/auth/register' }}
      copy={{
        eyebrow: 'Blockchain supply chain OS',
        lines: ['We make', 'supply chains'],
        lastWord: 'verifiable.',
        subtext:
          'Trace products from factory to customer, record every custody handoff, and verify authenticity against the blockchain — all in one workspace.',
      }}
      links={{
        explore: primary,
        howItWorks: { label: 'See how it works', href: '#how-it-works' },
      }}
      toggle={{ label: 'Verify authenticity', hint: { pointer: 'Click to verify', touch: 'Tap to verify' } }}
      stats={{
        value: 128400,
        suffix: '+',
        word: 'Shipments',
        states: { off: 'in transit', on: 'verified' },
        note: 'Across every ChainFlow workspace',
      }}
      certificate={{
        kicker: 'Chain record',
        type: 'Digital Product Passport',
        sampleLabel: 'Sample passport',
        demoNote: 'Demonstration record, not a live on-chain proof',
        recipientLabel: 'Current custodian',
        recipientNote: 'example custodian',
        status: { on: 'Chain verified', off: 'Awaiting verification' },
        statusDetail: {
          on: 'Every custody handoff on this sample is recorded and verified.',
          off: 'Switch verification on to inspect the chain-backed record.',
        },
        hover: 'Inspect passport',
        share: { idle: 'Copy share link', done: 'Link copied', locked: 'Verify to share' },
        tilt: { rest: 9, verified: 4, hover: 0 },
        detailsLabel: 'Passport details',
      }}
      credentials={RECORDS}
      statusBadge={{
        off: 'READY TO VERIFY',
        on: 'CHAIN VERIFIED',
        tail: 'SUPPLY CHAIN OS',
        stampTilt: -6,
        hint: 'Inspect seal',
        back: {
          title: 'Ledger verification',
          text: 'Every custody handoff is checked and recorded for authenticity.',
          action: 'Back',
        },
      }}
    />
  );
}

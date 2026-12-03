import GoRide from '@/components/ui/goride';
import { useAuth } from '@/hooks';

const riders = [
  {
    name: 'Elena',
    src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=112&h=112&q=80',
  },
  {
    name: 'Marcus',
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=112&h=112&q=80',
  },
  {
    name: 'Ava',
    src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=112&h=112&q=80',
  },
  {
    name: 'Daniel',
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=112&h=112&q=80',
  },
];

const live = {
  cities: [
    { name: 'Rotterdam', rides: 1284 },
    { name: 'Singapore', rides: 2932 },
    { name: 'Hamburg', rides: 1710 },
    { name: 'Los Angeles', rides: 846 },
    { name: 'Dubai', rides: 1170 },
  ],
  every: 3.2,
};

const driver = {
  name: 'Marcus Reed',
  initials: 'MR',
  rating: '4.9',
  trips: '2,140 deliveries',
  plate: 'CF-8214',
  pin: '4821',
};

const payment = { method: 'Invoice', note: 'Net 30 · Billed monthly' };

/**
 * ChainFlowHero — the landing-page hero. It embeds the interactive ChainFlow map and phone
 * under the public navbar, so the page keeps one sticky header.
 */
export default function ChainFlowHero() {
  const { isAuthenticated } = useAuth();

  const primary = isAuthenticated
    ? { label: 'Open dashboard', hover: 'Go to dashboard', href: '/dashboard' }
    : { label: 'Start tracking', hover: 'Create free account', href: '/auth/register' };

  return (
    <GoRide
      chrome={false}
      brand={{ name: 'ChainFlow', href: '/' }}
      nav={{
        links: [
          { label: 'Platform', href: '#origin-to-destination' },
          { label: 'Capabilities', href: '#capabilities' },
          { label: 'Verification', href: '/verify' },
          { label: 'How it works', href: '#how-it-works' },
        ],
        signIn: { label: 'Log in', href: '/auth/login' },
        cta: { label: 'Get started', hover: 'Create account', href: '/auth/register' },
      }}
      copy={{
        headline: 'Every shipment,',
        phrases: ['on one ledger.', 'in real time.', 'from origin.', 'verified at the door.'],
        phraseEvery: 2.8,
        lede: 'See your network move live. Tap the city to set a destination, then hold to dispatch a verified shipment.',
        primary,
        secondary: { label: 'See how it works', href: '#how-it-works' },
        stores: [
          { id: 'ios', label: 'App Store', href: '#download' },
          { id: 'android', label: 'Google Play', href: '#download' },
        ],
        rating: '99.9%',
        ratingNote: 'on-time delivery',
        stat: { value: '1.2M', label: 'shipments tracked' },
        riders,
      }}
      live={live}
      driver={driver}
      payment={payment}
      tagline="Every link, verified."
    />
  );
}

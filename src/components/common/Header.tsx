import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Home,
  LogOut,
  Menu,
  QrCode,
  Search,
  Settings as SettingsIcon,
} from 'lucide-react';
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '@/hooks';

interface HeaderProps {
  onMenuClick: () => void;
  pageTitle?: string;
}

interface Crumb {
  label: string;
  to?: string;
}

const LABELS: Record<string, string> = {
  dashboard: 'Dashboard',
  products: 'Products',
  add: 'Add Product',
  edit: 'Edit Product',
  shipments: 'Shipments',
  create: 'Create Shipment',
  'shipment-history': 'Shipment History',
  inventory: 'Inventory',
  warehouses: 'Warehouses',
  distributors: 'Distributors',
  'ownership-transfers': 'Ownership Transfers',
  blockchain: 'Blockchain',
  transactions: 'Transactions',
  verify: 'Verification',
  analytics: 'Analytics',
  users: 'User Management',
  settings: 'Settings',
  customer: 'Customers',
  history: 'Verification History',
};

const DETAIL_PREFIXES = ['shp', 'prod', 'tx', 'wh', 'usr'];

function looksLikeId(segment: string): boolean {
  // Known route words such as "products", "shipments", "warehouses", and
  // "users" share prefixes with demo IDs — never treat them as identifiers.
  if (LABELS[segment]) return false;
  return (
    /^[0-9a-f]{6,}$/i.test(segment) ||
    /^\d+$/.test(segment) ||
    DETAIL_PREFIXES.some((prefix) => segment.toLowerCase().startsWith(prefix))
  );
}

function buildCrumbs(pathname: string): Crumb[] {
  const segments = pathname.split('/').filter(Boolean);
  const crumbs: Crumb[] = [{ label: 'Dashboard', to: '/dashboard' }];

  if (segments.length === 0) return crumbs;

  let accumulated = '';
  segments.forEach((segment, index) => {
    accumulated += `/${segment}`;
    if (segment === 'dashboard') return;

    const isLast = index === segments.length - 1;
    const previouslyEdit = segments[index - 1] === 'edit';

    if (looksLikeId(segment) && previouslyEdit) {
      crumbs[crumbs.length - 1] = { label: 'Edit Product' };
      return;
    }

    const label = looksLikeId(segment)
      ? 'Details'
      : (LABELS[segment] ?? segment.replace(/-/g, ' '));
    crumbs.push({
      label: label.charAt(0).toUpperCase() + label.slice(1),
      ...(isLast ? {} : { to: accumulated }),
    });
  });

  return crumbs;
}

/**
 * Dashboard top bar: mobile menu, breadcrumbs, quick search, theme toggle,
 * and user menu. Search is a shortcut to the product catalog's search field.
 */
export default function Header({ onMenuClick, pageTitle }: HeaderProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const crumbs = buildCrumbs(location.pathname);

  const handleLogout = async () => {
    await logout();
    navigate('/auth/login', { replace: true });
  };

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '??';

  const roleLabel = user?.role.replace(/_/g, ' ') ?? '';

  return (
    <header className="sticky top-0 z-30 flex h-[76px] shrink-0 items-center gap-3 border-b border-border/80 bg-background/80 px-4 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65 md:px-6">
      {/* Hamburger (mobile) */}
      <Button
        variant="outline"
        size="icon"
        onClick={onMenuClick}
        className="shrink-0 rounded-full shadow-soft md:hidden"
        aria-label="Open sidebar"
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Mobile page title */}
      {pageTitle && (
        <h1 className="truncate font-display text-lg font-semibold md:hidden">{pageTitle}</h1>
      )}

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-1 md:flex">
        <Link
          to="/dashboard"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-brand-soft hover:text-accent-foreground"
          aria-label="Dashboard home"
        >
          <Home className="h-4 w-4" />
        </Link>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <span key={`${crumb.label}-${index}`} className="flex min-w-0 items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50" aria-hidden="true" />
              {crumb.to && !isLast ? (
                <Link
                  to={crumb.to}
                  className="truncate rounded-lg px-2 py-1 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="truncate rounded-lg bg-card px-2.5 py-1 text-sm font-semibold text-foreground shadow-soft"
                >
                  {crumb.label}
                </span>
              )}
            </span>
          );
        })}
      </nav>

      <div className="flex-1" />

      {/* Quick search shortcut */}
      <Link
        to="/dashboard/products"
        className="hidden h-10 items-center gap-2.5 rounded-full border border-border bg-card px-4 text-sm text-muted-foreground shadow-soft transition-colors hover:border-brand/35 hover:text-foreground lg:flex"
        aria-label="Search products"
      >
        <Search className="h-4 w-4" />
        <span>Search products…</span>
        <kbd className="ml-3 rounded-md border border-border bg-cream px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
          /
        </kbd>
      </Link>

      {/* Right actions */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <ThemeToggle />

        <Button
          variant="outline"
          size="icon"
          className="relative rounded-full shadow-soft text-muted-foreground hover:text-foreground"
          aria-label="Notifications (not available in this demo)"
          title="Notifications are not available in this demo"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-sun ring-2 ring-card" aria-hidden="true" />
        </Button>

        <div className="mx-0.5 hidden h-7 w-px bg-border sm:block" aria-hidden="true" />

        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex items-center gap-2 rounded-full border border-border bg-card p-1 pr-1.5 shadow-soft transition-colors hover:border-brand/35 hover:bg-brand-soft/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:pr-2.5"
                aria-label="Open user menu"
              >
                <Avatar className="h-8 w-8 ring-1 ring-border">
                  <AvatarFallback className="bg-sun text-[11px] font-bold text-ink-solid">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden flex-col items-start lg:flex">
                  <span className="max-w-[140px] truncate text-sm font-semibold leading-tight">
                    {user.name}
                  </span>
                  <span className="font-mono text-[9px] font-medium capitalize leading-tight tracking-[0.08em] text-muted-foreground">
                    {roleLabel}
                  </span>
                </span>
                <ChevronDown className="hidden h-3.5 w-3.5 text-muted-foreground lg:block" aria-hidden="true" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel className="normal-case tracking-normal">
                <p className="font-display text-sm font-semibold text-foreground">{user.name}</p>
                <p className="mt-0.5 truncate text-xs font-normal text-muted-foreground">
                  {user.email}
                </p>
                <Badge variant="secondary" className="mt-2 capitalize">
                  {roleLabel}
                </Badge>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => navigate('/settings')}>
                <SettingsIcon className="h-4 w-4 text-muted-foreground" />
                Account settings
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => navigate('/blockchain/verify')}>
                <QrCode className="h-4 w-4 text-muted-foreground" />
                Verify a product
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onSelect={() => { void handleLogout(); }}
                className="text-danger focus:bg-danger/10 focus:text-danger"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}

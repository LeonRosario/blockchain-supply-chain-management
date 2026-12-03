import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import {
  BadgeCheck,
  BarChart3,
  Building2,
  ClipboardList,
  Handshake,
  History,
  LayoutDashboard,
  Link2,
  Package,
  PackagePlus,
  PanelLeftClose,
  PanelLeftOpen,
  QrCode,
  Repeat2,
  Settings,
  ShieldCheck,
  Truck,
  Users,
  Warehouse,
  Workflow,
  X,
} from 'lucide-react';
import { cn } from '@/utils';
import { useAuth } from '@/hooks';
import type { UserRole } from '@/types';

// ─── Nav item definition ──────────────────────────────────────────────────────
interface NavItem {
  label: string;
  to: string;
  icon: React.ElementType;
  roles?: UserRole[]; // undefined = all roles
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const STAFF_ROLES: UserRole[] = [
  'admin',
  'manufacturer',
  'distributor',
  'warehouse_manager',
  'retailer',
];

const BLOCKCHAIN_ROLES: UserRole[] = ['admin', 'manufacturer', 'distributor'];

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
      {
        label: 'Analytics',
        to: '/analytics',
        icon: BarChart3,
        roles: STAFF_ROLES,
      },
    ],
  },
  {
    label: 'Products',
    items: [
      {
        label: 'All Products',
        to: '/dashboard/products',
        icon: Package,
        roles: STAFF_ROLES,
      },
      {
        label: 'Add Product',
        to: '/dashboard/products/add',
        icon: PackagePlus,
        roles: STAFF_ROLES,
      },
    ],
  },
  {
    label: 'Supply Chain',
    items: [
      {
        label: 'Shipments',
        to: '/shipments',
        icon: Truck,
        roles: STAFF_ROLES,
      },
      {
        label: 'Shipment History',
        to: '/shipment-history',
        icon: ClipboardList,
        roles: STAFF_ROLES,
      },
      {
        label: 'Inventory',
        to: '/inventory',
        icon: Warehouse,
        roles: STAFF_ROLES,
      },
      {
        label: 'Warehouses',
        to: '/warehouses',
        icon: Building2,
        roles: STAFF_ROLES,
      },
      {
        label: 'Distributors',
        to: '/distributors',
        icon: Handshake,
        roles: STAFF_ROLES,
      },
      {
        label: 'Ownership Transfers',
        to: '/ownership-transfers',
        icon: Repeat2,
        roles: STAFF_ROLES,
      },
    ],
  },
  {
    label: 'Blockchain',
    items: [
      {
        label: 'Ledger Overview',
        to: '/blockchain',
        icon: Link2,
        roles: BLOCKCHAIN_ROLES,
      },
      {
        label: 'Transactions',
        to: '/blockchain/transactions',
        icon: ShieldCheck,
        roles: BLOCKCHAIN_ROLES,
      },
      {
        label: 'Verification',
        to: '/blockchain/verify',
        icon: BadgeCheck,
      },
    ],
  },
  {
    label: 'Customers',
    items: [
      { label: 'Customer Verification', to: '/verify', icon: QrCode },
      {
        label: 'Verification History',
        to: '/customer/history',
        icon: History,
      },
    ],
  },
  {
    label: 'Administration',
    items: [
      { label: 'User Management', to: '/users', icon: Users, roles: ['admin'] },
      { label: 'Settings', to: '/settings', icon: Settings },
    ],
  },
];

// ─── Props ────────────────────────────────────────────────────────────────────
interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
}

export default function Sidebar({
  isOpen,
  onClose,
  collapsed,
  onToggleCollapsed,
}: SidebarProps) {
  const location = useLocation();
  const { user } = useAuth();
  const navRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Keep the active item visible when a route lives below the nav fold.
  useEffect(() => {
    const active = navRef.current?.querySelector<HTMLElement>(
      '[aria-current="page"]'
    );
    active?.scrollIntoView({
      block: 'nearest',
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, [location.pathname, collapsed, isOpen, reduce]);

  const visibleGroups = NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter(
      (item) => !item.roles || (user && item.roles.includes(user.role))
    ),
  })).filter((group) => group.items.length > 0);

  // Highlight the most specific matching nav item, so nested routes such as
  // /blockchain/verify do not also mark /blockchain as active.
  const activePath = visibleGroups
    .flatMap((group) => group.items)
    .filter(
      (item) =>
        location.pathname === item.to ||
        location.pathname.startsWith(`${item.to}/`)
    )
    .sort((a, b) => b.to.length - a.to.length)[0]?.to;

  const roleLabel = user?.role.replace(/_/g, ' ') ?? '';

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink-solid/40 backdrop-blur-sm md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside
        aria-label="Sidebar"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[var(--sidebar-width)] flex-col overflow-hidden',
          'border-r border-border bg-sidebar text-sidebar-foreground',
          'transition-[width,transform] duration-300 ease-out',
          'md:static md:z-auto md:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          collapsed
            ? 'md:w-[var(--sidebar-collapsed-width)]'
            : 'md:w-[var(--sidebar-width)]'
        )}
      >
        {/* Warm top wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-brand-soft/70 to-transparent"
        />

        {/* Logo row */}
        <div className="relative flex h-[76px] shrink-0 items-center justify-between border-b border-border/80 px-4">
          <Link
            to="/dashboard"
            className={cn(
              'group flex items-center gap-3 font-display font-semibold tracking-[-0.02em]',
              collapsed && 'md:mx-auto'
            )}
            onClick={onClose}
            aria-label="ChainFlow dashboard"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink/5 bg-sun text-ink-solid shadow-[0_8px_18px_-10px_rgb(255_216_111_/_0.9)] transition-transform duration-300 group-hover:-rotate-6">
              <Workflow className="h-5 w-5" />
            </span>
            <span className={cn('flex flex-col leading-none', collapsed && 'md:hidden')}>
              <span className="text-[17px]">ChainFlow</span>
              <span className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Trace workspace
              </span>
            </span>
          </Link>
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav
          ref={navRef}
          aria-label="Main navigation"
          className="relative flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin px-3 py-4"
        >
          <LayoutGroup id="sidebar-nav">
            <div className={cn('space-y-5', collapsed && 'md:space-y-3')}>
              {visibleGroups.map((group) => (
                <div key={group.label}>
                  <p
                    className={cn(
                      'mb-1.5 px-3 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-sidebar-muted',
                      collapsed && 'md:hidden'
                    )}
                  >
                    {group.label}
                  </p>
                  {collapsed && (
                    <div
                      aria-hidden="true"
                      className="mx-auto mb-2 hidden h-px w-6 bg-border md:block"
                    />
                  )}
                  <div className="space-y-0.5">
                    {group.items.map((item) => {
                      const isActive = activePath === item.to;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={onClose}
                          aria-current={isActive ? 'page' : undefined}
                          title={collapsed ? item.label : undefined}
                          className={cn(
                            'group/nav relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar',
                            isActive
                              ? 'text-sidebar-active-foreground'
                              : 'text-sidebar-foreground/75 hover:bg-sidebar-hover hover:text-sidebar-foreground',
                            collapsed && 'md:justify-center md:px-0'
                          )}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="sidebar-active-pill"
                              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                              className="absolute inset-0 rounded-xl border border-brand/25 bg-sidebar-active shadow-[inset_0_1px_0_rgb(255_255_255_/_0.5)]"
                              aria-hidden="true"
                            />
                          )}
                          <item.icon
                            className={cn(
                              'relative z-10 h-[17px] w-[17px] shrink-0 transition-transform duration-200 group-hover/nav:scale-110',
                              isActive && 'text-sidebar-active-foreground'
                            )}
                          />
                          <span
                            className={cn(
                              'relative z-10 truncate',
                              collapsed && 'md:hidden'
                            )}
                          >
                            {item.label}
                          </span>
                          {isActive && !collapsed && (
                            <span
                              aria-hidden="true"
                              className="relative z-10 ml-auto h-1.5 w-1.5 rounded-full bg-brand"
                            />
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </LayoutGroup>
        </nav>

        {/* Collapse toggle (desktop) */}
        <div className="relative hidden shrink-0 border-t border-border px-3 py-2 md:block">
          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={cn(
              'flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-sidebar-hover hover:text-foreground',
              collapsed && 'justify-center px-0'
            )}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4 shrink-0" />
            ) : (
              <PanelLeftClose className="h-4 w-4 shrink-0" />
            )}
            <span className={cn(collapsed && 'hidden')}>Collapse sidebar</span>
          </button>
        </div>

        {/* User chip at bottom */}
        {user && (
          <div
            className={cn(
              'relative shrink-0 border-t border-border px-3 py-3',
              collapsed && 'md:px-2'
            )}
          >
            <div
              className={cn(
                'flex items-center gap-3 rounded-2xl border border-border bg-card px-2.5 py-2.5 shadow-soft',
                collapsed && 'md:justify-center md:border-transparent md:bg-transparent md:px-0 md:shadow-none'
              )}
            >
              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-xs font-bold text-accent-foreground ring-1 ring-inset ring-brand/20">
                {user.name.charAt(0).toUpperCase()}
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-mint" title="Session active" />
              </div>
              <div className={cn('min-w-0 flex-1', collapsed && 'md:hidden')}>
                <p className="truncate text-sm font-semibold">{user.name}</p>
                <p className="truncate font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                  {roleLabel}
                </p>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

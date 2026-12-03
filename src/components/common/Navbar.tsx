import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Menu, QrCode, Workflow, X } from 'lucide-react';
import { Button } from '@/components/ui';
import { useAuth } from '@/hooks';

/**
 * Navbar — floating marketing navigation shown on public pages only.
 */
export default function Navbar() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex h-16 items-center justify-between gap-3 rounded-2xl border border-border bg-card/90 px-3 shadow-soft backdrop-blur-xl sm:px-5">
          {/* Brand */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 font-display font-semibold tracking-[-0.02em] text-foreground"
            onClick={close}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink/5 bg-sun text-ink-solid shadow-[0_8px_18px_-10px_rgb(255_216_111_/_0.9)] transition-transform duration-300 group-hover:-rotate-6">
              <Workflow className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-lg">ChainFlow</span>
              <span className="mt-1 font-mono text-[8px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Supply chain OS
              </span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Public navigation">
            <Link
              to="/"
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                isHome
                  ? 'bg-brand-soft text-accent-foreground'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              Home
            </Link>
            <Link
              to="/verify"
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                location.pathname.startsWith('/verify')
                  ? 'bg-brand-soft text-accent-foreground'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              <QrCode className="h-4 w-4" />
              Verify Product
            </Link>
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Button asChild variant="outline" size="sm" className="hidden rounded-full sm:inline-flex md:hidden">
              <Link to="/verify">
                <QrCode className="mr-1 h-4 w-4" />
                Verify
              </Link>
            </Button>

            {isAuthenticated ? (
              <Button asChild size="sm" className="hidden rounded-full sm:inline-flex">
                <Link to="/dashboard">
                  Dashboard
                  <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm" className="hidden rounded-full md:inline-flex">
                  <Link to="/auth/login">Sign In</Link>
                </Button>
                <Button asChild size="sm" className="hidden rounded-full sm:inline-flex">
                  <Link to="/auth/register">Get Started</Link>
                </Button>
              </>
            )}

            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-colors hover:bg-brand-soft md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={reduce ? false : { opacity: 0, y: -8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
              className="mt-2 overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-card md:hidden"
            >
              <Link
                to="/"
                onClick={close}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-brand-soft"
              >
                Home
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                to="/verify"
                onClick={close}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-brand-soft"
              >
                <span className="flex items-center gap-2">
                  <QrCode className="h-4 w-4 text-accent-foreground" />
                  Verify Product
                </span>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <div className="mt-2 grid gap-2 border-t border-border pt-2">
                {isAuthenticated ? (
                  <Button asChild className="w-full">
                    <Link to="/dashboard" onClick={close}>
                      Open dashboard
                      <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Link>
                  </Button>
                ) : (
                  <>
                    <Button asChild variant="outline" className="w-full">
                      <Link to="/auth/login" onClick={close}>Sign In</Link>
                    </Button>
                    <Button asChild className="w-full">
                      <Link to="/auth/register" onClick={close}>Get Started</Link>
                    </Button>
                  </>
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

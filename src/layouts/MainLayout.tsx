import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar, RouteFallback } from '@/components/common';

/**
 * MainLayout — wraps public-facing pages (Landing, verification, 404).
 */
export default function MainLayout() {
  const { pathname, hash } = useLocation();

  // Keep public route changes predictable; in-page hash jumps manage themselves.
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}
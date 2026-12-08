import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../../data/ministryData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-surface-card border-b border-outline">
      <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        <Link
          to="/"
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-primary text-on-primary">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              church
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-on-surface leading-tight">Beracah</span>
            <span className="font-body text-label-sm text-on-surface-muted">Christian Ministry</span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-md">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'font-label text-label-lg text-primary border-b-2 border-primary py-1'
                  : 'font-label text-label-lg text-on-surface-muted hover:text-primary transition-colors py-1'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            to="/give"
            className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-title-md text-accent" aria-hidden="true">
              volunteer_activism
            </span>
            <span>Give / Support</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-low text-on-surface"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-outline bg-surface-card px-page-margin py-gutter-md flex flex-col gap-gutter-xs"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? 'px-3 py-2 rounded bg-primary-tint text-primary font-label text-label-lg'
                  : 'px-3 py-2 rounded text-on-surface-muted hover:bg-surface-low hover:text-primary font-label text-label-lg'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

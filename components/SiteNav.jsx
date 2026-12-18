import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import site from '../data/site';

export const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
];

// Desktop: a row of small uppercase links and one black button.
// Phones: on the homepage, full-width stacked buttons; on inner pages, a slim
// bar with the name and a menu toggle that reveals the same stacked buttons.
export default function SiteNav({ variant = 'page' }) {
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);
  const isHome = variant === 'home';
  const links = isHome ? navLinks : [{ href: '/', label: 'Home' }, ...navLinks];

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className={`site-nav site-nav--${variant}${open ? ' is-open' : ''}`} aria-label="Primary">
      {!isHome && (
        <div className="site-nav__bar">
          <Link className="site-nav__name" href="/">
            {site.name}
          </Link>
          <button
            type="button"
            className="site-nav__toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span className="site-nav__toggle-icon" aria-hidden="true" />
          </button>
        </div>
      )}
      <div className="site-nav__menu" id="site-menu">
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={pathname === l.href ? 'page' : undefined}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link className="button" href="/work-with-me" aria-current={pathname === '/work-with-me' ? 'page' : undefined}>
          Work with me
        </Link>
      </div>
    </nav>
  );
}

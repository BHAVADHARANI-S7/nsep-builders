import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import logo from '../../assets/logo/nsep-logo.png';
import { navLinks, siteConfig } from '../../data/siteConfig';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors hover:text-gold-600 ${
      isActive ? 'text-gold-600' : 'text-ink'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Link to="/" aria-label={`${siteConfig.name} – home`} className="shrink-0">
          <img src={logo} alt={siteConfig.name} className="h-14 w-auto" />
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main navigation">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={`tel:${siteConfig.phoneDial}`} className="hidden items-center gap-2 text-sm font-semibold text-ink md:inline-flex xl:hidden 2xl:inline-flex">
            <Phone size={16} className="text-gold-600" /> {siteConfig.phoneDisplay}
          </a>
          <Link to="/contact" className="btn-gold hidden sm:inline-flex">Get a Quote</Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-neutral-300 xl:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-neutral-200 bg-white xl:hidden" aria-label="Mobile navigation">
          <div className="container-x flex flex-col py-3">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `border-b border-neutral-100 py-3 text-base font-medium ${isActive ? 'text-gold-600' : 'text-ink'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn-gold mt-4">Get a Quote</Link>
          </div>
        </nav>
      )}
    </header>
  );
}

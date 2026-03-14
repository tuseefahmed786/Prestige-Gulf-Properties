import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'ROI Calculator', to: '/roi-calculator' },
  { label: 'Contact', to: '/contact' }
];

function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brand-mist">
      <header className="sticky top-0 z-50 border-b border-brand-ink/10 bg-brand-mist/90 backdrop-blur-xl">
        <div className="luxury-container flex items-center justify-between py-4">
          <Link to="/" className="font-display text-xl tracking-wide text-brand-ink sm:text-2xl lg:text-3xl">
            Prestige Gulf <span className="text-brand-gold">Properties</span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-semibold uppercase tracking-[0.2em] transition ${
                    isActive ? 'text-brand-gold' : 'text-brand-slate hover:text-brand-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link className="btn-primary" to="/contact">
              Contact Form
            </Link>
          </nav>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-ink/20 bg-white/90 md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="relative h-4 w-5">
              <span
                className={`absolute left-0 top-0 block h-0.5 w-5 bg-brand-ink transition-transform duration-300 ${
                  open ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] block h-0.5 w-5 bg-brand-ink transition-opacity duration-300 ${
                  open ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] block h-0.5 w-5 bg-brand-ink transition-transform duration-300 ${
                  open ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
        {open && (
          <div className="border-t border-brand-ink/10 bg-brand-mist/95 shadow-xl backdrop-blur md:hidden">
            <div className="luxury-container flex flex-col gap-3 py-5">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl border border-brand-ink/10 bg-white px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-slate"
                >
                  {item.label}
                </NavLink>
              ))}
              <Link className="btn-primary" to="/contact" onClick={() => setOpen(false)}>
                Contact Form
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="mt-20 bg-brand-ink text-white">
        <div className="luxury-container grid gap-10 py-16 md:grid-cols-4">
          <div>
            <h3 className="font-display text-2xl text-brand-gold">Prestige Gulf Properties</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Premium UAE brokerage connecting local and international investors with exceptional luxury
              homes and high-performing real estate opportunities.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Office</h4>
            <p className="mt-3 text-sm text-white/80">Office 2104, Sheikh Zayed Road, Dubai, UAE</p>
            <p className="mt-2 text-sm text-white/80">sales@prestigegulfproperties.ae</p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Properties</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>Luxury Apartments</li>
              <li>Penthouses</li>
              <li>Investment Properties</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Locations</h4>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>Dubai Marina</li>
              <li>Downtown Dubai</li>
              <li>Palm Jumeirah</li>
              <li>Dubai Hills Estate</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="luxury-container flex flex-wrap items-center justify-between gap-4 py-5 text-xs uppercase tracking-[0.18em] text-white/60">
            <span>Copyright 2026 Prestige Gulf Properties</span>
            <a
              href="https://designstodevelop.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-brand-gold/40 bg-brand-gold/10 px-4 py-2 text-[11px] font-semibold normal-case tracking-[0.08em] text-brand-gold transition hover:bg-brand-gold/20"
            >
              Designed an developed by designs to develop.com
            </a>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-brand-gold">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-brand-gold">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;

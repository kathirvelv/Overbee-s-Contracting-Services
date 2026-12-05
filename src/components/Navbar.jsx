import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShieldCheck, X, ArrowRight, PhoneCall } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/land-clearing', label: 'Land Clearing & Excavation' },
  { to: '/demolition', label: 'Demolition' },
  { to: '/bid-request', label: 'Bid Request' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="header-utility">
        <div className="container header-utility-inner">
          <div className="utility-item">
            <ShieldCheck size={15} color="#FBBF24" aria-hidden="true" />
            <span>
              <span className="utility-badge">NC Commercial Contractor</span> — Licensed, Bonded &amp; Insured for Johnston County Operations
            </span>
          </div>
          <div className="utility-item">
            <PhoneCall size={14} color="#FBBF24" aria-hidden="true" />
            <span>Estimating Desk: Clayton, NC &bull; 24–48 Hr RFI Turnaround</span>
          </div>
        </div>
      </div>

      <div className="container navbar-inner">
        <Link to="/" className="brand-link" aria-label="Overbee's Contracting Services Home">
          <BrandLogo />
        </Link>

        <nav className="nav-desktop" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-cta-wrap">
          <Link to="/bid-request" className="btn btn-amber nav-cta-btn">
            Request a Quote / Submit RFP
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer${mobileOpen ? ' open' : ''}`}
      >
        <nav className="mobile-nav-list" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
            >
              <span>{item.label}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </NavLink>
          ))}
        </nav>

        <Link to="/bid-request" className="btn btn-amber mobile-drawer-cta">
          Request a Quote / Submit RFP
        </Link>

        <div className="mobile-drawer-trust">
          <ShieldCheck size={16} color="#FBBF24" aria-hidden="true" />
          <span>Licensed, Bonded &amp; Insured for Johnston County Operations</span>
        </div>
      </div>
    </header>
  );
}

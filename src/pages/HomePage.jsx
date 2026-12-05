import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  Droplets,
  Hammer,
  Landmark,
  ShieldCheck,
  Trees,
} from 'lucide-react';

const CREDENTIALS = [
  {
    id: '01',
    label: 'NC State Licensing',
    text: 'Fully Certified & Registered Commercial Contractor in NC.',
    icon: Award,
  },
  {
    id: '02',
    label: 'Risk & Coverage',
    text: 'Multi-Million Dollar General Liability Framework.',
    icon: ShieldCheck,
  },
  {
    id: '03',
    label: 'Bonding Assurance',
    text: 'Substantial Bonding Capacity for County, Municipal & Commercial Sites.',
    icon: Landmark,
  },
];

const CAPABILITIES = [
  {
    section: 'Section A',
    title: 'Acreage Land Clearing & Excavation.',
    description:
      'Industrial land clearing, root-raking, and site leveling for major sub-divisions and strip malls.',
    to: '/land-clearing',
    linkText: 'Explore Land Clearing & Fleet',
    icon: Trees,
    image: '/images/fleet-mulcher.jpg',
    badge: 'Mass Clearing & Grading',
  },
  {
    section: 'Section B',
    title: 'Commercial Demolition & Hauling.',
    description:
      'Safe, high-efficiency structural tear-downs, hazardous concrete fracturing, and total lot remediation.',
    to: '/demolition',
    linkText: 'Review Demolition Protocols',
    icon: Hammer,
    image: '/images/demolition-site.jpg',
    badge: 'Structural Take-Downs',
  },
  {
    section: 'Section C',
    title: 'Retention Ponds & Drainage Civil Engineering.',
    description:
      'Precision grading, environmental erosion control, storm-water basins, and engineering-grade culvert layouts.',
    to: '/land-clearing#drainage',
    linkText: 'View Civil Drainage Specs',
    icon: Droplets,
    image: '/images/fleet-excavator.jpg',
    badge: 'Storm-Water & Civil',
  },
];

export function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div
          className="hero-bg"
          style={{ backgroundImage: "url('/images/hero-earthwork.jpg')" }}
          aria-hidden="true"
        />
        <div className="hero-overlay" aria-hidden="true" />

        <div className="container hero-content">
          <div>
            <div className="eyebrow">
              <Building2 size={14} aria-hidden="true" />
              <span>Built on Trust, Equipped for Scale</span>
            </div>
            <h1 className="hero-title">
              Heavy-Duty Site-Prep &amp; Civil Earthwork in Clayton &amp; Johnston County.
            </h1>
            <p className="hero-subtitle">
              From large-scale commercial acreage clearing to precision engineered retention ponds, Overbee&rsquo;s Contracting delivers the specialized fleet, licensing, and strict structural capabilities that corporate builders and GCs count on to bring projects in on-ratio, on-schedule, and completely inside code.
            </p>
            <div className="hero-actions">
              <Link to="/bid-request" className="btn btn-amber">
                Submit RFP / Request a Quote
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/land-clearing" className="btn btn-outline-white">
                Review Our Fleet
              </Link>
            </div>
          </div>

          <div className="hero-spec-panel">
            <h2 className="spec-panel-title">GC Readiness &amp; Execution Profile</h2>
            <div className="spec-grid">
              <div className="spec-item">
                <span className="spec-value">100%</span>
                <span className="spec-label">Self-Performed Earthwork &amp; Clearing</span>
              </div>
              <div className="spec-item">
                <span className="spec-value">24–48 Hr</span>
                <span className="spec-label">Formal RFP &amp; RFI Estimating Turnaround</span>
              </div>
              <div className="spec-item">
                <span className="spec-value">50+ Acres</span>
                <span className="spec-label">Commercial, Industrial &amp; Municipal Scale</span>
              </div>
              <div className="spec-item">
                <span className="spec-value">NC Licensed</span>
                <span className="spec-label">Multi-Million Liability &amp; Bonding Capacity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="credential-bar" aria-label="Corporate Credential Verification">
        <div className="container">
          <div className="credential-grid">
            {CREDENTIALS.map((cred) => {
              const Icon = cred.icon;
              return (
                <div key={cred.id} className="credential-item">
                  <div className="credential-icon-box">
                    <Icon size={21} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="credential-tag">Credential {cred.id} &bull; {cred.label}</span>
                    <p className="credential-text">{cred.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-slate">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Core Capabilities Matrix</span>
            <h2 className="section-title">
              Commercial-Grade Site Preparation From Raw Acreage to Pad-Ready Elevation
            </h2>
            <p className="section-desc">
              Built for general contractors, municipal engineers, and commercial developers who demand zero scheduling bottlenecks and strict inspection compliance.
            </p>
          </div>

          <div className="grid-3">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article key={cap.section} className="card">
                  <div className="card-media">
                    <img src={cap.image} alt={cap.title} loading="lazy" />
                    <span className="card-media-badge">{cap.badge}</span>
                  </div>
                  <div className="card-body">
                    <div className="card-icon">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <span className="card-label">{cap.section}</span>
                    <h3 className="card-title">{cap.title}</h3>
                    <p className="card-text">{cap.description}</p>
                    <div className="card-footer">
                      <Link to={cap.to} className="card-link">
                        <span>{cap.linkText}</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <h2 className="cta-band-title">Ready to Mobilize on Your Johnston County Project?</h2>
            <p className="cta-band-text">
              Upload civil plans, CAD/DWG drawings, or project scopes directly to our estimating desk for a guaranteed 24 to 48 business hour response.
            </p>
          </div>
          <Link to="/bid-request" className="btn btn-amber">
            Request a Quote / Submit RFP
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

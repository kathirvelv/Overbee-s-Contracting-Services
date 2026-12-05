import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building,
  CheckCircle2,
  Hammer,
  Recycle,
  ShieldAlert,
} from 'lucide-react';

const DELIVERABLES = [
  {
    code: 'Service A',
    title: 'Commercial Strip Mall & Industrial Structural Tear-Downs.',
    description:
      'Fast, professional structure elimination to make room for new high-density builds.',
    icon: Building,
  },
  {
    code: 'Service B',
    title: 'Sub-Surface Concrete Crushing & Removal.',
    description:
      'Heavy hydraulic hammer processing to fracture thick foundation beds, pads, parking installations, and footings.',
    icon: Hammer,
  },
  {
    code: 'Service C',
    title: 'Total Debris Management & Eco-Conscious Recycling.',
    description:
      'Immediate sorting, hauling, and documentation of structural debris to meet modern municipal environmental sustainability standards.',
    icon: Recycle,
  },
];

const SAFETY_PROTOCOLS = [
  'Local Municipal Permitting & Clearance Coordination',
  'OSHA Hazardous Planning & Jobsite Safety Matrix',
  'Environmental Dust Suppression & Silt Control',
  'Utility Disconnect & Line-Kill Verification Prior to Mobilization',
];

export function DemolitionPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-inner">
          <div className="eyebrow">
            <ShieldAlert size={14} aria-hidden="true" />
            <span>Demolition, Site Prep &amp; Safety Profiles</span>
          </div>
          <h1 className="page-banner-title">
            Surgical Structural Take-Downs &amp; Environmental Compliance.
          </h1>
          <p className="page-banner-body">
            Demolition demands calculated strategy, total risk control, and absolute site clearing. Overbee&rsquo;s handles total layout wipe-outs, concrete slab break-ups, and strip mall clearings safely and clean.
          </p>
        </div>
      </section>

      <section className="section section-slate">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', marginBottom: '48px' }}>
            <div>
              <span className="section-kicker">Field Execution Standards</span>
              <h2 className="section-title">
                Controlled Deconstruction Engineered for Zero GC Liability
              </h2>
              <p className="section-desc" style={{ marginBottom: '20px' }}>
                From multi-tenant retail strip centers to reinforced industrial slabs, our demolition crews isolate structural zones, fracture sub-surface footings cleanly, and leave a certified, build-ready footprint.
              </p>
              <Link to="/bid-request" className="btn btn-navy">
                Schedule a Demolition Site Walk / RFP
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="card" style={{ borderTopColor: '#D97706' }}>
              <div className="card-media">
                <img
                  src="/images/demolition-site.jpg"
                  alt="Heavy hydraulic excavator performing commercial concrete demolition"
                />
                <span className="card-media-badge">Controlled Commercial Demo</span>
              </div>
            </div>
          </div>

          <div className="section-header">
            <span className="section-kicker">Primary Demolition Deliverables</span>
            <h2 className="section-title">End-to-End Structural Removal &amp; Lot Remediation</h2>
          </div>

          <div className="grid-3">
            {DELIVERABLES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.code} className="card">
                  <div className="card-body">
                    <div className="card-icon">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <span className="card-label">{item.code}</span>
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-text" style={{ marginBottom: 0 }}>
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="compliance-panel">
            <div>
              <span className="section-kicker" style={{ color: '#FBBF24' }}>
                Strict Risk Management &amp; Permitting Protocols
              </span>
              <h2 className="compliance-title">
                Complete Pre-Ground Compliance Shielding the General Contractor
              </h2>
              <p className="compliance-copy">
                We don&rsquo;t break ground until the safety parameters are secure. Overbee&rsquo;s completely self-manages local municipal permitting, OSHA hazardous planning, environmental dust controls, and line-kill coordination to shield the general contractor from legal and operational liability.
              </p>
            </div>

            <ul className="compliance-checklist">
              {SAFETY_PROTOCOLS.map((protocol) => (
                <li key={protocol}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{protocol}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <h2 className="cta-band-title">Planning a Commercial Tear-Down or Slab Removal?</h2>
            <p className="cta-band-text">
              Submit your site layout or demo specifications through our commercial RFP intake portal for rapid estimating review.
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

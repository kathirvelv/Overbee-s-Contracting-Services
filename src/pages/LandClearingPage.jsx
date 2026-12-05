import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Droplets, Layers } from 'lucide-react';

const FLEET_ASSETS = [
  {
    asset: 'Asset 1',
    title: 'High-Capacity Tracked Bulldozers.',
    description:
      'Engineered for high-volume pushing, rough mass grading, structural pad cuts, and deep cut-and-fill operations.',
    image: '/images/fleet-bulldozer.jpg',
    badge: 'Mass Grading & Cut-and-Fill',
    specs: ['Heavy Blade Mass Earthmoving', 'Structural Building Pad Cuts', 'GPS / Laser Grade Compatibility'],
  },
  {
    asset: 'Asset 2',
    title: 'Heavy Hydraulic Excavators.',
    description:
      'Equipped for heavy foundational digging, deep storm-water trenching, heavy structural utility lines, and precision retention pond shaping.',
    image: '/images/fleet-excavator.jpg',
    badge: 'Deep Trenching & Basins',
    specs: ['Deep Storm-Water Trenching', 'Structural Utility Excavations', 'Engineered Retention Shaping'],
  },
  {
    asset: 'Asset 3',
    title: 'Specialized Forestry Mulchers.',
    description:
      'High-velocity mastication systems for immediate environmental underbrush control, selective low-impact clearing, and total timber reduction.',
    image: '/images/fleet-mulcher.jpg',
    badge: 'Acreage Mastication',
    specs: ['High-Velocity Timber Reduction', 'Immediate Underbrush Clearing', 'Low-Impact Soil Preservation'],
  },
];

const CASE_STUDIES = [
  {
    id: 'Civil Case Study A',
    title: 'Certified Retention Basin Excavation.',
    description:
      'Built out to exact blueprint specs to prevent runoff and ensure long-term structural soil integrity.',
    icon: Droplets,
    highlights: [
      'Engineered storm-water holding capacity and spillway alignment',
      'Sub-grade soil compaction and erosion stabilization',
      'Built to municipal and county engineering tolerances',
    ],
  },
  {
    id: 'Civil Case Study B',
    title: 'Laser-Guided Drainage Slope Grading.',
    description:
      'Laser-guided slope grading to clear municipal inspections instantly and secure certificates of occupancy.',
    icon: Compass,
    highlights: [
      'Positive sheet-flow drainage across commercial parking and pads',
      'Engineering-grade culvert elevations and swale tie-ins',
      'Inspection-ready finish grades with zero rework delays',
    ],
  },
];

export function LandClearingPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-inner">
          <div className="eyebrow">
            <Layers size={14} aria-hidden="true" />
            <span>Land Clearing &amp; Excavation Capabilities</span>
          </div>
          <h1 className="page-banner-title">
            High-Acreage Site Preparation &amp; Engineered Earthmoving Work.
          </h1>
          <p className="page-banner-body">
            We transform raw North Carolina acreage into clean, pad-ready commercial build environments. GCs choose Overbee&rsquo;s because we self-perform all phases of earthwork without relying on third-party scheduling delays.
          </p>
        </div>
      </section>

      <section className="section section-slate">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">The Heavy Specialized Fleet Showcase</span>
            <h2 className="section-title">
              Owned, Job-Ready Iron Built for High-Production Commercial Acreage
            </h2>
            <p className="section-desc">
              Every machine in the Overbee&rsquo;s Contracting Services fleet is maintained for continuous commercial production across Johnston County red clay, timber tracts, and industrial sub-grades.
            </p>
          </div>

          <div className="grid-3">
            {FLEET_ASSETS.map((item) => (
              <article key={item.asset} className="card">
                <div className="card-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="card-media-badge">{item.badge}</span>
                </div>
                <div className="card-body">
                  <span className="card-label">{item.asset}</span>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-text">{item.description}</p>
                  <div className="card-footer">
                    <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px', fontSize: '0.86rem', color: '#334155', fontWeight: 700 }}>
                      {item.specs.map((spec) => (
                        <li key={spec} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <CheckCircle2 size={15} color="#D97706" aria-hidden="true" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="drainage" className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-kicker">Case Studies &amp; Technical Drainage Engineering</span>
            <h2 className="section-title">
              Precision Storm-Water Control &amp; Municipal Inspection Readiness
            </h2>
            <p className="section-desc">
              Managing water runoff is the difference between a passing inspection and a shut-down job site. Our teams possess extensive local geology expertise to deliver:
            </p>
          </div>

          <div className="grid-2">
            {CASE_STUDIES.map((cs) => {
              const Icon = cs.icon;
              return (
                <article key={cs.id} className="case-card">
                  <div className="case-header">
                    <div className="card-icon" style={{ marginBottom: 0 }}>
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <span className="card-label" style={{ display: 'block', marginBottom: '2px' }}>
                        {cs.id}
                      </span>
                      <h3 className="card-title" style={{ margin: 0 }}>
                        {cs.title}
                      </h3>
                    </div>
                  </div>
                  <p className="card-text" style={{ marginBottom: '16px' }}>
                    {cs.description}
                  </p>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '10px', fontSize: '0.9rem', color: '#1B365D', fontWeight: 700 }}>
                    {cs.highlights.map((hl) => (
                      <li key={hl} style={{ display: 'flex', alignItems: 'flex-start', gap: '9px' }}>
                        <CheckCircle2 size={16} color="#D97706" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <h2 className="cta-band-title">Need Mass Earthwork or Retention Basin Pricing?</h2>
            <p className="cta-band-text">
              Send your grading plans and acreage scope directly to our estimators for rapid commercial bid turnaround.
            </p>
          </div>
          <Link to="/bid-request" className="btn btn-amber">
            Submit RFP / Request a Quote
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

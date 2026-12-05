import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo light />
            <p style={{ marginTop: '16px', marginBottom: 0, maxWidth: '420px', fontSize: '0.92rem', lineHeight: 1.65 }}>
              Heavy-duty site preparation, commercial land clearing, structural demolition, and precision civil drainage engineering serving general contractors and commercial developers across Clayton and Johnston County, North Carolina.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/land-clearing">Land Clearing &amp; Excavation</Link></li>
              <li><Link to="/demolition">Demolition &amp; Safety Profiles</Link></li>
              <li><Link to="/bid-request">Bid Request / Submit RFP</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Compliance &amp; Operations</h3>
            <ul className="footer-links">
              <li>NC Certified Commercial Contractor</li>
              <li>Multi-Million Dollar General Liability</li>
              <li>Municipal &amp; Commercial Bonding Capacity</li>
              <li>Clayton &amp; Johnston County Operations</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Overbee&apos;s Contracting Services. All rights reserved.</span>
          <span>Licensed, Bonded &amp; Insured for Johnston County Operations</span>
        </div>
      </div>
    </footer>
  );
}

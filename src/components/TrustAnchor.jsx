import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export function TrustAnchor() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <aside
      className="floating-trust-anchor"
      aria-label="Johnston County Licensing and Insurance Verification"
    >
      <ShieldCheck size={20} className="floating-trust-icon" aria-hidden="true" />
      <span>Licensed, Bonded &amp; Insured for Johnston County Operations</span>
      <button
        type="button"
        className="floating-trust-close"
        onClick={() => setVisible(false)}
        aria-label="Dismiss compliance badge"
      >
        <X size={15} />
      </button>
    </aside>
  );
}

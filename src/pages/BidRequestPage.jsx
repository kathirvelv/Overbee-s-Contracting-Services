import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  FileUp,
  Lock,
  ShieldCheck,
  Trash2,
} from 'lucide-react';

const PROJECT_TYPES = [
  'Commercial Strip/Retail',
  'Residential Subdivision',
  'Industrial Hub',
  'Municipal Site Work',
  'Infrastructure Earthmoving',
];

const ACREAGE_SCOPES = [
  'Under 5 Acres',
  '5 to 20 Acres',
  '20 to 50 Acres',
  '50+ Total Scope Acres',
];

const ACCEPTED_EXTENSIONS = ['.pdf', '.cad', '.dwg', '.zip'];
const MAX_FILE_BYTES = 50 * 1024 * 1024; // 50MB

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function BidRequestPage() {
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    corporateContact: '',
    email: '',
    phone: '',
    projectType: '',
    acreageScope: '',
    notes: '',
  });
  const [uploadedFile, setUploadedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [errors, setErrors] = useState({});
  const [submissionRef, setSubmissionRef] = useState(null);

  const validateAndSetFile = (file) => {
    if (!file) return;
    const lowerName = file.name.toLowerCase();
    const validExt = ACCEPTED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    if (!validExt) {
      setErrors((prev) => ({
        ...prev,
        file: 'Unsupported format. Upload PDF, CAD, DWG, or ZIP files only.',
      }));
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        file: 'File exceeds the 50MB maximum blueprint upload limit.',
      }));
      return;
    }
    setUploadedFile(file);
    setErrors((prev) => {
      const next = { ...prev };
      delete next.file;
      return next;
    });
  };

  const handleFieldChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!formData.corporateContact.trim()) {
      nextErrors.corporateContact = 'Corporate name and point of contact are required.';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Enter a valid estimating division email address.';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid direct field office or estimating phone number.';
    }
    if (!formData.projectType) {
      nextErrors.projectType = 'Select a project classification.';
    }
    if (!formData.acreageScope) {
      nextErrors.acreageScope = 'Select total site acreage scope.';
    }
    if (!uploadedFile) {
      nextErrors.file = 'Attach civil plans, site layouts, or blueprint package (PDF, CAD, DWG, or ZIP).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setSubmissionRef({
      id: `OCS-RFP-${randomCode}`,
      corporateContact: formData.corporateContact,
      email: formData.email,
      phone: formData.phone,
      projectType: formData.projectType,
      acreageScope: formData.acreageScope,
      fileName: uploadedFile.name,
      fileSize: formatBytes(uploadedFile.size),
    });
  };

  const handleReset = () => {
    setFormData({
      corporateContact: '',
      email: '',
      phone: '',
      projectType: '',
      acreageScope: '',
      notes: '',
    });
    setUploadedFile(null);
    setErrors({});
    setSubmissionRef(null);
  };

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-inner">
          <div className="eyebrow">
            <FileCheck2 size={14} aria-hidden="true" />
            <span>Commercial Bid Request / RFP Intake Portal</span>
          </div>
          <h1 className="page-banner-title">
            Expedite Your Site Estimate &mdash; Submit Blueprints for Fast Estimation.
          </h1>
          <p className="page-banner-body">
            Accelerate your procurement timeline. Use our secure intake server to upload civil engineering plans, site layouts, and project scopes directly to our estimating desk. Our estimators review incoming RFPs instantly to prevent bidding delays.
          </p>
        </div>
      </section>

      <section className="section section-slate">
        <div className="container rfp-layout">
          <div className="rfp-card">
            {submissionRef ? (
              <div className="rfp-success-banner" role="status" aria-live="polite">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                  <CheckCircle2 size={28} color="#15803D" aria-hidden="true" />
                  <div>
                    <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#166534' }}>
                      RFP Package Logged &bull; Reference {submissionRef.id}
                    </span>
                    <h2 style={{ margin: 0, fontSize: '1.35rem', color: '#0F172A' }}>
                      Blueprint Package Received by Estimating Desk
                    </h2>
                  </div>
                </div>
                <p style={{ margin: '0 0 18px', color: '#1E293B', lineHeight: 1.6 }}>
                  Thank you, <strong>{submissionRef.corporateContact}</strong>. Your{' '}
                  <strong>{submissionRef.projectType}</strong> package ({submissionRef.acreageScope}) with attachment{' '}
                  <code>{submissionRef.fileName}</code> ({submissionRef.fileSize}) has been queued for estimating review.
                </p>
                <div className="sla-box" style={{ marginTop: 0, marginBottom: '20px', backgroundColor: '#FFFFFF' }}>
                  Once submitted, Overbee&rsquo;s Contracting Services guarantees an initial feedback loop or formal Request for Information (RFI) document issued to your project manager within <strong>24 to 48 business hours maximum</strong>.
                </div>
                <button type="button" className="btn btn-navy" onClick={handleReset}>
                  Submit Another RFP Package
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ marginBottom: '24px' }}>
                  <span className="section-kicker">Secure Commercial Estimating Intake</span>
                  <h2 className="section-title" style={{ marginBottom: '6px' }}>
                    Commercial RFP &amp; Blueprint Submission Form
                  </h2>
                  <p style={{ margin: 0, fontSize: '0.94rem', color: '#475569' }}>
                    All five core procurement fields are required for immediate estimating assignment.
                  </p>
                </div>

                <div className="form-grid">
                  <div className="form-group form-group-full">
                    <label htmlFor="corporateContact" className="form-label">
                      Full Corporate Name &amp; Point of Contact Name
                      <span className="form-required">*</span>
                    </label>
                    <input
                      id="corporateContact"
                      type="text"
                      className="form-control"
                      placeholder="e.g., Carolina Commercial Builders LLC — Marcus Vance, Senior PM"
                      value={formData.corporateContact}
                      onChange={handleFieldChange('corporateContact')}
                      required
                    />
                    {errors.corporateContact && <span className="form-error">{errors.corporateContact}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="estimatingEmail" className="form-label">
                      Direct Field Office / Estimating Email
                      <span className="form-required">*</span>
                    </label>
                    <input
                      id="estimatingEmail"
                      type="email"
                      className="form-control"
                      placeholder="estimating@company.com"
                      value={formData.email}
                      onChange={handleFieldChange('email')}
                      required
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="estimatingPhone" className="form-label">
                      Estimating Division Direct Phone
                      <span className="form-required">*</span>
                    </label>
                    <input
                      id="estimatingPhone"
                      type="tel"
                      className="form-control"
                      placeholder="(919) 555-0148"
                      value={formData.phone}
                      onChange={handleFieldChange('phone')}
                      required
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="projectType" className="form-label">
                      Project Classification
                      <span className="form-required">*</span>
                    </label>
                    <select
                      id="projectType"
                      className="form-control"
                      value={formData.projectType}
                      onChange={handleFieldChange('projectType')}
                      required
                    >
                      <option value="">Select Project Classification...</option>
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && <span className="form-error">{errors.projectType}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="acreageScope" className="form-label">
                      Total Acreage Scope
                      <span className="form-required">*</span>
                    </label>
                    <select
                      id="acreageScope"
                      className="form-control"
                      value={formData.acreageScope}
                      onChange={handleFieldChange('acreageScope')}
                      required
                    >
                      <option value="">Select Site Acreage Scope...</option>
                      {ACREAGE_SCOPES.map((scope) => (
                        <option key={scope} value={scope}>
                          {scope}
                        </option>
                      ))}
                    </select>
                    {errors.acreageScope && <span className="form-error">{errors.acreageScope}</span>}
                  </div>

                  <div className="form-group form-group-full">
                    <label htmlFor="blueprintUpload" className="form-label">
                      Secure Blueprint &amp; Civil Plan Upload (PDF, CAD, DWG, ZIP &mdash; Max 50MB)
                      <span className="form-required">*</span>
                    </label>
                    <div
                      className={`upload-zone${dragActive ? ' drag-active' : ''}`}
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragActive(true);
                      }}
                      onDragLeave={() => setDragActive(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragActive(false);
                        validateAndSetFile(e.dataTransfer.files?.[0]);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                    >
                      <input
                        ref={fileInputRef}
                        id="blueprintUpload"
                        type="file"
                        accept=".pdf,.cad,.dwg,.zip"
                        style={{ display: 'none' }}
                        onChange={(e) => validateAndSetFile(e.target.files?.[0])}
                      />
                      <FileUp size={30} className="upload-zone-icon" aria-hidden="true" />
                      <p className="upload-title">
                        Drag &amp; drop civil engineering plans here, or click to browse
                      </p>
                      <p className="upload-hint">
                        Accepts PDF, CAD, DWG, and ZIP packages up to 50MB
                      </p>
                    </div>

                    {uploadedFile && (
                      <div className="upload-file-pill">
                        <span>
                          {uploadedFile.name} ({formatBytes(uploadedFile.size)})
                        </span>
                        <button
                          type="button"
                          className="upload-remove-btn"
                          onClick={() => {
                            setUploadedFile(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          aria-label="Remove uploaded file"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                    {errors.file && <span className="form-error">{errors.file}</span>}
                  </div>

                  <div className="form-group form-group-full">
                    <label htmlFor="projectNotes" className="form-label">
                      Bid Deadline / Site Location Notes (Optional)
                    </label>
                    <textarea
                      id="projectNotes"
                      rows={3}
                      className="form-control"
                      placeholder="Include target mobilization window, Clayton / Johnston County parcel ID, or specific RFI instructions..."
                      value={formData.notes}
                      onChange={handleFieldChange('notes')}
                    />
                  </div>
                </div>

                <div style={{ marginTop: '24px' }}>
                  <button type="submit" className="btn btn-amber" style={{ width: '100%' }}>
                    Submit Commercial RFP &amp; Blueprint Package
                  </button>
                </div>

                <div className="sla-box">
                  <strong>Service-Level Agreement Assurance:</strong> Once submitted, Overbee&rsquo;s Contracting Services guarantees an initial feedback loop or formal Request for Information (RFI) document issued to your project manager within 24 to 48 business hours maximum.
                </div>
              </form>
            )}
          </div>

          <aside className="rfp-sidebar">
            <div className="sidebar-card sidebar-card-navy">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Clock size={22} color="#FBBF24" aria-hidden="true" />
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>
                  24–48 Business Hour RFI SLA
                </h3>
              </div>
              <p style={{ margin: '12px 0 0', fontSize: '0.92rem', color: '#E2E8F0', lineHeight: 1.6 }}>
                Our estimating desk prioritizes time-sensitive commercial bid dates across Clayton, Smithfield, Garner, and Johnston County corridors.
              </p>
            </div>

            <div className="sidebar-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#1B365D' }}>
                <Lock size={20} color="#D97706" aria-hidden="true" />
                <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>
                  Accepted Bid Documentation
                </h3>
              </div>
              <ul className="sidebar-list">
                <li>
                  <CheckCircle2 size={16} color="#D97706" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <span>Full Civil &amp; Grading Plan Sets (.PDF)</span>
                </li>
                <li>
                  <CheckCircle2 size={16} color="#D97706" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <span>Topographical &amp; Cut/Fill Surveys (.CAD / .DWG)</span>
                </li>
                <li>
                  <CheckCircle2 size={16} color="#D97706" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <span>Multi-Document Bid Packages (.ZIP up to 50MB)</span>
                </li>
              </ul>
            </div>

            <div className="sidebar-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#1B365D' }}>
                <ShieldCheck size={20} color="#D97706" aria-hidden="true" />
                <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>
                  Compliance Credentials Included
                </h3>
              </div>
              <p style={{ margin: '10px 0 0', fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
                COIs, NC commercial contractor registration, and bonding verification letters are furnished alongside formal bid proposals upon request.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

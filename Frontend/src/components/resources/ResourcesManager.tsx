import React, { useEffect, useState } from 'react';

export default function ResourcesManager() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = previewOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [previewOpen]);

  const triggerDownload = () => {
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3500);
  };

  return (
    <>
      {/* High-Trust Featured Document Card */}
      <div className="bg-surface-card rounded-xl p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 md:gap-6">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-error-container text-on-error-container flex flex-col items-center justify-center shrink-0 shadow-inner">
              <span className="material-symbols-outlined text-[32px] md:text-[36px]">
                picture_as_pdf
              </span>
              <span className="font-label-sm text-[10px] font-bold tracking-wider leading-none mt-1">
                PDF
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-teal-light text-secondary font-label-sm text-label-sm font-bold">
                  Official PDF Document
                </span>
                <span className="text-on-surface-variant font-label-sm text-label-sm">
                  • 4 Pages
                </span>
                <span className="text-on-surface-variant font-label-sm text-label-sm">
                  • Form Ref:{' '}
                  <strong className="text-primary font-bold">RF-APP-2026</strong>
                </span>
              </div>
              <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                Project Proposal and Funding Application Form
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                Official application form for organisations submitting project
                proposals and requesting funding support from RISE Foundation UK.
                Please complete all required sections before electronic return.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0 pt-2 lg:pt-0">
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-[#eff4ff] font-semibold text-label-lg flex items-center justify-center gap-1.5 transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-[20px]">
                visibility
              </span>
              <span>View Document</span>
            </button>
            <button
              type="button"
              onClick={triggerDownload}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#00b050] hover:bg-[#009242] text-white font-bold text-label-lg shadow-sm flex items-center justify-center gap-2 transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">
                download
              </span>
              <span>Download Application</span>
            </button>
          </div>
        </div>

        <div className="mt-6 pt-6 bg-surface-container-low/60 -mx-6 -mb-6 md:-mx-8 md:-mb-8 px-6 md:px-8 py-4 rounded-b-xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
            <span className="material-symbols-outlined text-secondary text-[18px]">
              verified_user
            </span>
            <span>
              Accepted for Leicestershire grassroots, health enrichment, and
              educational programs.
            </span>
          </div>
          <div className="flex items-center gap-4 text-label-sm font-label-sm text-on-surface-variant">
            <span>
              File size: <strong className="text-primary">284 KB</strong>
            </span>
            <span className="text-outline-variant">|</span>
            <span>
              Last Updated:{' '}
              <strong className="text-primary">January 2026</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Document Preview Modal */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy-dark/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="bg-surface-card rounded-xl max-w-3xl w-full shadow-2xl flex flex-col overflow-hidden max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-primary-container text-on-primary flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-accent-gold">
                  description
                </span>
                <div>
                  <h4 className="font-title-lg text-title-lg text-surface-bright">
                    Project Proposal &amp; Funding Application Form
                  </h4>
                  <p className="font-label-sm text-label-sm text-surface-container-high opacity-80">
                    Reference: RF-APP-2026 • 4 Pages Official Form
                  </p>
                </div>
              </div>
              <button
                aria-label="Close modal"
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="w-8 h-8 rounded-full bg-surface-container-low/10 hover:bg-surface-container-low/20 flex items-center justify-center text-on-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto space-y-6 bg-surface-canvas">
              <div className="bg-surface-card p-6 rounded-lg shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 bg-surface-container-low px-4 py-2 rounded">
                  <span className="font-label-sm text-label-sm font-semibold text-secondary">
                    PAGE 1 OF 4
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Charity Commission England &amp; Wales
                  </span>
                </div>
                <div className="space-y-2">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-bold">
                    Section 1
                  </span>
                  <h5 className="font-headline-sm text-headline-sm text-primary">
                    Applicant Organisation &amp; Contact Profile
                  </h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Formal applicant registration numbers, lead trustee contacts,
                    charity operational address, and bank governance declarations.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-body-sm font-body-sm text-on-surface-variant pt-2">
                  <div className="bg-surface-container-lowest p-3 rounded">
                    <span className="text-xs uppercase text-outline font-semibold block">
                      Section Scope
                    </span>
                    <span>Statutory Compliance &amp; KYC</span>
                  </div>
                  <div className="bg-surface-container-lowest p-3 rounded">
                    <span className="text-xs uppercase text-outline font-semibold block">
                      Required Sign-off
                    </span>
                    <span>Chair or Senior Trustee</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface-card p-6 rounded-lg shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 bg-surface-container-low px-4 py-2 rounded">
                  <span className="font-label-sm text-label-sm font-semibold text-secondary">
                    PAGES 2 &amp; 3
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Proposal &amp; Budget Assessment
                  </span>
                </div>
                <div className="space-y-2">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-bold">
                    Section 2
                  </span>
                  <h5 className="font-headline-sm text-headline-sm text-primary">
                    Intervention Rationale, Outcomes &amp; Financial Plan
                  </h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Statement of local Leicestershire need, measurable
                    health/education targets, monitoring timeline, and full
                    breakdown of itemised grant costs.
                  </p>
                </div>
              </div>

              <div className="bg-surface-card p-6 rounded-lg shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 bg-surface-container-low px-4 py-2 rounded">
                  <span className="font-label-sm text-label-sm font-semibold text-secondary">
                    PAGE 4
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Legal Declaration
                  </span>
                </div>
                <div className="space-y-2">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider font-bold">
                    Section 3
                  </span>
                  <h5 className="font-headline-sm text-headline-sm text-primary">
                    Applicant Declaration &amp; Safeguarding Guarantee
                  </h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Binding agreement to supply post-project impact reporting,
                    audit verification receipts, and alignment with RISE
                    safeguarding criteria.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-surface-card flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shadow-inner">
              <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  verified
                </span>
                Official 2026 Grant Application
              </span>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="px-4 py-2.5 rounded-lg font-semibold text-label-lg text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition-all shadow-sm"
                >
                  Close Preview
                </button>
                <button
                  type="button"
                  onClick={() => {
                    triggerDownload();
                    setPreviewOpen(false);
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#00b050] hover:bg-[#009242] text-white font-bold text-label-lg flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    download
                  </span>
                  <span>Download Form</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Download Toast */}
      <div
        className={`fixed bottom-6 right-6 z-50 transition-all duration-300 pointer-events-none flex items-center gap-3 bg-brand-navy-dark text-on-primary px-5 py-4 rounded-xl shadow-2xl ${
          toastVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-24 opacity-0'
        }`}
      >
        <span className="material-symbols-outlined text-secondary-container text-[24px]">
          task_alt
        </span>
        <div className="flex flex-col">
          <span className="font-title-lg text-title-lg text-surface-bright leading-tight">
            Document Downloaded
          </span>
          <span className="font-body-sm text-body-sm text-surface-container">
            RF-APP-2026.pdf is now downloading.
          </span>
        </div>
      </div>
    </>
  );
}

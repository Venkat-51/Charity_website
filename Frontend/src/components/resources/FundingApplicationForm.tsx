import React, { useEffect, useRef, useState } from 'react';

interface CostRow {
  id: number;
  description: string;
  quantity: string;
  costs: string;
}

interface CountryCurrency {
  code: string;
  country: string;
  currencyCode: string;
  currencyName: string;
  symbol: string;
  rateFromGBP: number;
  sampleEstimated: string;
  sampleRequested: string;
}

const COUNTRY_CURRENCIES: CountryCurrency[] = [
  {
    code: 'GB',
    country: 'United Kingdom',
    currencyCode: 'GBP',
    currencyName: 'British Pounds',
    symbol: '£',
    rateFromGBP: 1,
    sampleEstimated: '2,500',
    sampleRequested: '1,500',
  },
  {
    code: 'US',
    country: 'United States',
    currencyCode: 'USD',
    currencyName: 'US Dollars',
    symbol: '$',
    rateFromGBP: 1.27,
    sampleEstimated: '3,200',
    sampleRequested: '1,900',
  },
  {
    code: 'EU',
    country: 'European Union',
    currencyCode: 'EUR',
    currencyName: 'Euros',
    symbol: '€',
    rateFromGBP: 1.17,
    sampleEstimated: '2,900',
    sampleRequested: '1,750',
  },
  {
    code: 'IN',
    country: 'India',
    currencyCode: 'INR',
    currencyName: 'Indian Rupees',
    symbol: '₹',
    rateFromGBP: 107,
    sampleEstimated: '2,50,000',
    sampleRequested: '1,50,000',
  },
  {
    code: 'AU',
    country: 'Australia',
    currencyCode: 'AUD',
    currencyName: 'Australian Dollars',
    symbol: 'A$',
    rateFromGBP: 1.95,
    sampleEstimated: '4,900',
    sampleRequested: '2,900',
  },
  {
    code: 'CA',
    country: 'Canada',
    currencyCode: 'CAD',
    currencyName: 'Canadian Dollars',
    symbol: 'C$',
    rateFromGBP: 1.78,
    sampleEstimated: '4,450',
    sampleRequested: '2,650',
  },
];

function detectDefaultCountryCode(): string {
  if (typeof window === 'undefined') return 'GB';
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const lang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    const regionMatch = lang.match(/[-_]([A-Za-z]{2})$/);
    const region = regionMatch ? regionMatch[1].toUpperCase() : '';

    if (tz.includes('Kolkata') || tz.includes('Calcutta') || region === 'IN') return 'IN';
    if (tz.startsWith('Australia/') || region === 'AU') return 'AU';
    if (tz.includes('Toronto') || tz.includes('Vancouver') || tz.includes('Montreal') || tz.includes('Edmonton') || region === 'CA') return 'CA';
    if (tz === 'Europe/London' || region === 'GB') return 'GB';
    if (tz.startsWith('America/') || region === 'US') return 'US';
    if (tz.startsWith('Europe/')) return 'EU';
  } catch {
    // Fallback to UK default
  }
  return 'GB';
}

function convertAmountString(
  raw: string,
  fromCurrency: CountryCurrency,
  toCurrency: CountryCurrency
): string {
  const trimmed = raw.trim();
  if (!trimmed) return raw;
  const cleaned = trimmed.replace(/^(A\$|C\$|£|\$|€|₹)\s*/i, '').replace(/,/g, '');
  if (!/^\d+(\.\d+)?$/.test(cleaned)) {
    return trimmed.replace(/^(A\$|C\$|£|\$|€|₹)\s*/i, '');
  }
  const numeric = parseFloat(cleaned);
  if (!Number.isFinite(numeric)) return raw;
  const inGBP = numeric / fromCurrency.rateFromGBP;
  const converted = Math.round(inGBP * toCurrency.rateFromGBP);
  const locale = toCurrency.currencyCode === 'INR' ? 'en-IN' : 'en-GB';
  return converted.toLocaleString(locale);
}

function formatWithCurrency(raw: string, currency: CountryCurrency | null): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  const stripped = trimmed.replace(/^(A\$|C\$|£|\$|€|₹)\s*/i, '');
  return currency ? `${currency.symbol}${stripped}` : stripped;
}

interface FormData {
  // Step 1
  dateOfApplication: string;
  projectName: string;
  organisationName: string;
  projectLead: string;
  address: string;
  telephone: string;
  email: string;
  // Step 2
  projectDescription: string;
  background: string;
  beneficiaries: string;
  interventions: string;
  intendedOutcomes: string;
  proposedStartDate: string;
  proposedEndDate: string;
  progressMonitoring: string;
  successMeasurement: string;
  // Step 3
  fundingDetails: string;
  estimatedCosts: string;
  costBreakdown: CostRow[];
  totalAmountRequested: string;
  intendedUseOfFunds: string;
  otherFundingSources: string;
  amountPayableTo: string;
  accountName: string;
  accountNumber: string;
  swiftOrBankDetails: string;
  fcraRegistration: string;
  // Step 4
  declarationAccepted: boolean;
  applicantName: string;
  signatureDataUrl: string;
}

const STEPS = [
  { number: 1, title: 'Applicant & Organisation', short: 'Applicant' },
  { number: 2, title: 'Project Details', short: 'Project' },
  { number: 3, title: 'Funding & Financial Details', short: 'Funding' },
  { number: 4, title: 'Declaration & Submission', short: 'Declaration' },
] as const;

const INITIAL_FORM_DATA: FormData = {
  dateOfApplication: new Date().toISOString().split('T')[0],
  projectName: '',
  organisationName: '',
  projectLead: '',
  address: '',
  telephone: '',
  email: '',
  projectDescription: '',
  background: '',
  beneficiaries: '',
  interventions: '',
  intendedOutcomes: '',
  proposedStartDate: '',
  proposedEndDate: '',
  progressMonitoring: '',
  successMeasurement: '',
  fundingDetails: '',
  estimatedCosts: '',
  costBreakdown: [{ id: 1, description: '', quantity: '', costs: '' }],
  totalAmountRequested: '',
  intendedUseOfFunds: '',
  otherFundingSources: '',
  amountPayableTo: '',
  accountName: '',
  accountNumber: '',
  swiftOrBankDetails: '',
  fcraRegistration: '',
  declarationAccepted: false,
  applicantName: '',
  signatureDataUrl: '',
};

const inputClass =
  'w-full bg-surface-canvas border border-border-subtle rounded-lg px-3.5 py-2.5 font-body-md text-sm text-brand-navy-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all placeholder:text-outline';

function sanitizeNumericInput(value: string, allowDecimal = true): string {
  if (!allowDecimal) {
    return value.replace(/[^0-9]/g, '');
  }
  const cleaned = value.replace(/[^0-9.]/g, '');
  const dotIndex = cleaned.indexOf('.');
  if (dotIndex === -1) return cleaned;
  return cleaned.slice(0, dotIndex + 1) + cleaned.slice(dotIndex + 1).replace(/\./g, '');
}

const labelClass = 'block font-label-lg text-sm font-semibold text-brand-navy-dark mb-1.5';

export default function FundingApplicationForm() {
  const [step, setStep] = useState<number>(1);
  const [countryCode, setCountryCode] = useState<string>('');
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<string[]>([]);
  const [showReview, setShowReview] = useState<boolean>(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedCurrency =
    COUNTRY_CURRENCIES.find((c) => c.code === countryCode) ?? null;

  const handleCountryChange = (nextCode: string) => {
    if (!nextCode) {
      setCountryCode('');
      return;
    }
    const nextCurrency = COUNTRY_CURRENCIES.find((c) => c.code === nextCode);
    if (!nextCurrency || nextCode === countryCode) return;
    const prevCurrency = selectedCurrency;

    setCountryCode(nextCode);
    if (!prevCurrency) return;

    setFormData((prev) => ({
      ...prev,
      estimatedCosts: convertAmountString(prev.estimatedCosts, prevCurrency, nextCurrency),
      totalAmountRequested: convertAmountString(prev.totalAmountRequested, prevCurrency, nextCurrency),
      costBreakdown: prev.costBreakdown.map((row) => ({
        ...row,
        costs: convertAmountString(row.costs, prevCurrency, nextCurrency),
      })),
    }));
  };

  // Digital Signature Canvas refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);

  useEffect(() => {
    if (step !== 4 || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#00254b';

    if (formData.signatureDataUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
      };
      img.src = formData.signatureDataUrl;
    }
  }, [step]);

  const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors.length > 0) setErrors([]);
  };

  // Cost breakdown table handlers
  const addCostRow = () => {
    setFormData((prev) => ({
      ...prev,
      costBreakdown: [
        ...prev.costBreakdown,
        { id: Date.now(), description: '', quantity: '', costs: '' },
      ],
    }));
  };

  const removeCostRow = (id: number) => {
    setFormData((prev) => {
      if (prev.costBreakdown.length <= 1) return prev;
      return {
        ...prev,
        costBreakdown: prev.costBreakdown.filter((row) => row.id !== id),
      };
    });
  };

  const updateCostRow = (
    id: number,
    field: 'description' | 'quantity' | 'costs',
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      costBreakdown: prev.costBreakdown.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      ),
    }));
    if (errors.length > 0) setErrors([]);
  };

  // Canvas signature helpers
  const getCanvasPoint = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDrawing = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    isDrawingRef.current = true;
    const { x, y } = getCanvasPoint(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { x, y } = getCanvasPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const canvas = canvasRef.current;
    if (canvas) {
      updateField('signatureDataUrl', canvas.toDataURL('image/png'));
    }
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    updateField('signatureDataUrl', '');
  };

  const validateStep = (targetStep: number): string[] => {
    const errs: string[] = [];
    if (targetStep === 1) {
      if (!formData.projectName.trim()) errs.push('Name of the Project is required.');
      if (!formData.organisationName.trim()) errs.push('Name of Organisation is required.');
      if (!formData.projectLead.trim()) errs.push('Project Lead / Coordinator is required.');
      if (!formData.address.trim()) errs.push('Address is required.');
      if (!formData.telephone.trim()) errs.push('Telephone is required.');
      if (!formData.email.trim()) {
        errs.push('Email is required.');
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        errs.push('Please enter a valid Email address.');
      }
    } else if (targetStep === 2) {
      if (!formData.projectDescription.trim()) errs.push('Description of Project is required.');
      if (!formData.background.trim()) errs.push('Background is required.');
      if (!formData.beneficiaries.trim()) errs.push('Beneficiaries is required.');
      if (!formData.interventions.trim()) errs.push('Interventions is required.');
      if (!formData.intendedOutcomes.trim()) errs.push('Intended Outcomes is required.');
      if (!formData.proposedStartDate.trim()) errs.push('Proposed Start Date is required.');
      if (!formData.proposedEndDate.trim()) errs.push('Proposed End Date is required.');
      if (!formData.progressMonitoring.trim()) {
        errs.push("How will the project's progress be monitored? is required.");
      }
      if (!formData.successMeasurement.trim()) {
        errs.push('How will the success of the project be measured? is required.');
      }
    } else if (targetStep === 3) {
      if (!selectedCurrency) errs.push('Country & Currency is required.');
      if (!formData.fundingDetails.trim()) errs.push('Details of funding requested is required.');
      if (!formData.estimatedCosts.trim()) errs.push('Estimated costs of project is required.');
      const hasValidCostRow = formData.costBreakdown.some(
        (r) => r.description.trim() && r.quantity.trim() && r.costs.trim()
      );
      if (!hasValidCostRow) {
        errs.push('Please complete at least one row in the Breakdown of costs table.');
      }
      if (!formData.totalAmountRequested.trim()) {
        errs.push(
          selectedCurrency
            ? `Total amount requested in ${selectedCurrency.currencyName} (${selectedCurrency.currencyCode}) is required.`
            : 'Total amount requested is required.'
        );
      }
      if (!formData.intendedUseOfFunds.trim()) {
        errs.push('Intended use of funds, if granted is required.');
      }
    } else if (targetStep === 4) {
      if (!formData.declarationAccepted) {
        errs.push('Please acknowledge the Guarantee / Declaration statement.');
      }
      if (!formData.applicantName.trim()) errs.push('Applicant Name is required.');
      if (!formData.signatureDataUrl) {
        errs.push('Please provide your digital signature.');
      }
    }
    return errs;
  };

  const handleNext = () => {
    const stepErrors = validateStep(step);
    if (stepErrors.length > 0) {
      setErrors(stepErrors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setErrors([]);
    setStep((prev) => Math.min(4, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevious = () => {
    setErrors([]);
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReview = () => {
    const stepErrors = validateStep(4);
    if (stepErrors.length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors([]);
    setShowReview(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const stepErrors = validateStep(4);
    if (stepErrors.length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors([]);
    setShowReview(false);
    const refId = `RF-APP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submittedRef) {
    return (
      <div className="bg-surface-card rounded-2xl p-6 sm:p-10 shadow-md border border-border-subtle text-center max-w-3xl mx-auto">
        <div className="w-16 h-16 rounded-full bg-green-light text-secondary flex items-center justify-center mx-auto mb-4">
          <span className="material-symbols-outlined text-4xl">task_alt</span>
        </div>
        <span className="inline-block px-3 py-1 rounded-full bg-teal-light text-secondary text-xs font-bold uppercase tracking-wider mb-3">
          Application Submitted
        </span>
        <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-brand-navy-dark">
          Thank You! Your Proposal Has Been Submitted
        </h2>
        <p className="text-sm sm:text-base text-on-surface-variant mt-3 max-w-xl mx-auto leading-relaxed">
          Your Project Proposal and Funding Application for{' '}
          <strong className="text-brand-navy-dark">{formData.projectName}</strong> on behalf of{' '}
          <strong className="text-brand-navy-dark">{formData.organisationName}</strong> has been recorded.
        </p>

        <div className="mt-6 p-4 rounded-xl bg-surface-canvas border border-border-subtle inline-flex flex-col sm:flex-row items-center gap-3 text-sm">
          <span className="text-on-surface-variant">Application Reference:</span>
          <strong className="font-bold text-primary text-base">{submittedRef}</strong>
        </div>

        <div className="mt-6 p-4 rounded-xl bg-gold-light border border-accent-gold/40 text-left text-xs text-brand-navy-dark space-y-1.5">
          <p className="font-bold">Next Steps &amp; Enquiries:</p>
          <p>
            • For clarifications or supporting receipts/documents, email{' '}
            <a href="mailto:info@risefoundationuk.com" className="text-secondary font-semibold underline">
              info@risefoundationuk.com
            </a>
            .
          </p>
          <p>
            • Submitted to: The Chairman, RISE Foundation UK (Leicester). The trustees reserve the right to make decisions on applications.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setFormData(INITIAL_FORM_DATA);
              setCountryCode('');
              setStep(1);
              setSubmittedRef(null);
            }}
            className="px-6 py-2.5 rounded-lg bg-primary hover:bg-brand-navy-dark text-white text-sm font-semibold transition-colors"
          >
            Submit Another Application
          </button>
          <a
            href="/"
            className="px-6 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary text-sm font-semibold transition-colors"
          >
            Return to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Validation Error Alert */}
      {errors.length > 0 && (
        <div
          role="alert"
          className="p-4 rounded-xl bg-error-container text-on-error-container border border-error/20 flex items-start gap-3"
        >
          <span className="material-symbols-outlined text-[22px] shrink-0 mt-0.5">error</span>
          <div className="text-xs sm:text-sm space-y-1">
            <div className="font-bold">Please complete the required fields before continuing:</div>
            <ul className="list-disc list-inside space-y-0.5">
              {errors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Main Form Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-surface-card rounded-2xl p-6 sm:p-8 shadow-sm border border-border-subtle space-y-6"
        noValidate
      >
        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="border-b border-border-subtle pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Section 1 • Step 1 of 4
              </span>
              <h2 className="font-headline-sm text-xl sm:text-2xl font-bold text-brand-navy-dark mt-1">
                Applicant &amp; Organisation Details
              </h2>
            </div>

            <div>
              <label className={labelClass} htmlFor="projectName">
                Name of the Project <span className="text-error">*</span>
              </label>
              <input
                id="projectName"
                type="text"
                required
                placeholder="Enter project title"
                value={formData.projectName}
                onChange={(e) => updateField('projectName', e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="organisationName">
                  Name of Organisation <span className="text-error">*</span>
                </label>
                <input
                  id="organisationName"
                  type="text"
                  required
                  placeholder="Enter organisation name"
                  value={formData.organisationName}
                  onChange={(e) => updateField('organisationName', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="projectLead">
                  Project Lead / Coordinator <span className="text-error">*</span>
                </label>
                <input
                  id="projectLead"
                  type="text"
                  required
                  placeholder="Full name of project lead"
                  value={formData.projectLead}
                  onChange={(e) => updateField('projectLead', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass} htmlFor="address">
                Address <span className="text-error">*</span>
              </label>
              <textarea
                id="address"
                rows={3}
                required
                placeholder="Full registered or operational address"
                value={formData.address}
                onChange={(e) => updateField('address', e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="telephone">
                  Telephone <span className="text-error">*</span>
                </label>
                <input
                  id="telephone"
                  type="tel"
                  required
                  placeholder="e.g. +44 116 000 0000"
                  value={formData.telephone}
                  onChange={(e) => updateField('telephone', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="email">
                  Email <span className="text-error">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="contact@organisation.org"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="border-b border-border-subtle pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Section 2 • Step 2 of 4
              </span>
              <h2 className="font-headline-sm text-xl sm:text-2xl font-bold text-brand-navy-dark mt-1">
                Project Details
              </h2>
            </div>

            <div>
              <label className={labelClass} htmlFor="projectDescription">
                1. Description of Project <span className="text-error">*</span>
              </label>
              <textarea
                id="projectDescription"
                rows={3}
                required
                placeholder="Provide a clear overview of the proposed project"
                value={formData.projectDescription}
                onChange={(e) => updateField('projectDescription', e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="background">
                  Background <span className="text-error">*</span>
                </label>
                <textarea
                  id="background"
                  rows={3}
                  required
                  placeholder="Context, local need, and rationale"
                  value={formData.background}
                  onChange={(e) => updateField('background', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="beneficiaries">
                  Beneficiaries <span className="text-error">*</span>
                </label>
                <textarea
                  id="beneficiaries"
                  rows={3}
                  required
                  placeholder="Who will benefit and estimated numbers"
                  value={formData.beneficiaries}
                  onChange={(e) => updateField('beneficiaries', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="interventions">
                  Interventions <span className="text-error">*</span>
                </label>
                <textarea
                  id="interventions"
                  rows={3}
                  required
                  placeholder="Key activities and delivery plan"
                  value={formData.interventions}
                  onChange={(e) => updateField('interventions', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="intendedOutcomes">
                  Intended Outcomes <span className="text-error">*</span>
                </label>
                <textarea
                  id="intendedOutcomes"
                  rows={3}
                  required
                  placeholder="Expected measurable impact"
                  value={formData.intendedOutcomes}
                  onChange={(e) => updateField('intendedOutcomes', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="proposedStartDate">
                  Proposed Start Date <span className="text-error">*</span>
                </label>
                <input
                  id="proposedStartDate"
                  type="date"
                  required
                  value={formData.proposedStartDate}
                  onChange={(e) => updateField('proposedStartDate', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="proposedEndDate">
                  Proposed End Date <span className="text-error">*</span>
                </label>
                <input
                  id="proposedEndDate"
                  type="date"
                  required
                  value={formData.proposedEndDate}
                  onChange={(e) => updateField('proposedEndDate', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass} htmlFor="progressMonitoring">
                2. How will the project&rsquo;s progress be monitored?{' '}
                <span className="text-error">*</span>
              </label>
              <textarea
                id="progressMonitoring"
                rows={3}
                required
                placeholder="Describe reporting cadence, milestones, and oversight"
                value={formData.progressMonitoring}
                onChange={(e) => updateField('progressMonitoring', e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass} htmlFor="successMeasurement">
                3. How will the success of the project be measured?{' '}
                <span className="text-error">*</span>
              </label>
              <textarea
                id="successMeasurement"
                rows={3}
                required
                placeholder="Describe evaluation metrics and indicators of success"
                value={formData.successMeasurement}
                onChange={(e) => updateField('successMeasurement', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="border-b border-border-subtle pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Section 2 (Continued) • Step 3 of 4
              </span>
              <h2 className="font-headline-sm text-xl sm:text-2xl font-bold text-brand-navy-dark mt-1">
                4. Funding &amp; Financial Details
              </h2>
            </div>

            <div>
              <label className={labelClass} htmlFor="fundingDetails">
                Details of funding requested <span className="text-error">*</span>
              </label>
              <textarea
                id="fundingDetails"
                rows={3}
                required
                placeholder="Summarise the funding requested for this project"
                value={formData.fundingDetails}
                onChange={(e) => updateField('fundingDetails', e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Country & Currency Selector */}
            <div className="bg-surface-canvas rounded-xl px-4 py-3 border border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-xl">public</span>
                <div>
                  <label
                    htmlFor="countryCurrencySelect"
                    className="block text-xs font-bold uppercase tracking-wider text-brand-navy-dark"
                  >
                    Country &amp; Currency <span className="text-error">*</span>
                  </label>
                  <p className="text-xs text-on-surface-variant">
                    Select your country to update all funding amounts and currency symbols.
                  </p>
                </div>
              </div>
              <div className="sm:min-w-[260px]">
                <select
                  id="countryCurrencySelect"
                  required
                  value={countryCode}
                  onChange={(e) => handleCountryChange(e.target.value)}
                  className={`w-full bg-white border border-border-subtle rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all ${
                    countryCode ? 'text-brand-navy-dark' : 'text-on-surface-variant'
                  }`}
                >
                  <option value="">Select country &amp; currency...</option>
                  {COUNTRY_CURRENCIES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.country} — {item.currencyCode} ({item.symbol})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="estimatedCosts">
                  Estimated costs of project
                  {selectedCurrency ? ` (${selectedCurrency.currencyCode})` : ''}{' '}
                  <span className="text-error">*</span>
                </label>
                <div className="relative">
                  {selectedCurrency && (
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm font-bold text-secondary">
                      {selectedCurrency.symbol}
                    </span>
                  )}
                  <input
                    id="estimatedCosts"
                    type="text"
                    inputMode="decimal"
                    required
                    placeholder={
                      selectedCurrency
                        ? `e.g. ${selectedCurrency.sampleEstimated}`
                        : 'Select country & currency first'
                    }
                    value={formData.estimatedCosts}
                    onChange={(e) =>
                      updateField('estimatedCosts', sanitizeNumericInput(e.target.value))
                    }
                    className={`${inputClass} ${
                      selectedCurrency
                        ? selectedCurrency.symbol.length > 1
                          ? 'pl-11'
                          : 'pl-9'
                        : ''
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="totalAmountRequested">
                  Total amount requested
                  {selectedCurrency
                    ? ` in ${selectedCurrency.currencyName} (${selectedCurrency.currencyCode})`
                    : ''}{' '}
                  <span className="text-error">*</span>
                </label>
                <div className="relative">
                  {selectedCurrency && (
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm font-bold text-secondary">
                      {selectedCurrency.symbol}
                    </span>
                  )}
                  <input
                    id="totalAmountRequested"
                    type="text"
                    inputMode="decimal"
                    required
                    placeholder={
                      selectedCurrency
                        ? `e.g. ${selectedCurrency.sampleRequested}`
                        : 'Select country & currency first'
                    }
                    value={formData.totalAmountRequested}
                    onChange={(e) =>
                      updateField('totalAmountRequested', sanitizeNumericInput(e.target.value))
                    }
                    className={`${inputClass} ${
                      selectedCurrency
                        ? selectedCurrency.symbol.length > 1
                          ? 'pl-11'
                          : 'pl-9'
                        : ''
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Dynamic Cost Breakdown Table */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <label className="font-label-lg text-sm font-semibold text-brand-navy-dark">
                  Breakdown of costs where applicable <span className="text-error">*</span>
                </label>
                <button
                  type="button"
                  onClick={addCostRow}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-teal-light hover:bg-secondary text-secondary hover:text-white text-xs font-bold transition-colors self-start sm:self-auto"
                >
                  <span className="material-symbols-outlined text-[16px]">add</span>
                  <span>Add Row</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-border-subtle">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="bg-surface-container-low text-xs font-bold text-brand-navy-dark border-b border-border-subtle">
                      <th className="py-3 px-3 w-16">S.No</th>
                      <th className="py-3 px-3">Description</th>
                      <th className="py-3 px-3 w-28">Quantity</th>
                      <th className="py-3 px-3 w-36">
                        Costs{selectedCurrency ? ` (${selectedCurrency.symbol})` : ''}
                      </th>
                      <th className="py-3 px-3 w-20 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle bg-white text-sm">
                    {formData.costBreakdown.map((row, index) => (
                      <tr key={row.id}>
                        <td className="py-2.5 px-3 font-semibold text-on-surface-variant">
                          {index + 1}
                        </td>
                        <td className="py-2.5 px-3">
                          <input
                            type="text"
                            placeholder="Item description"
                            value={row.description}
                            onChange={(e) =>
                              updateCostRow(row.id, 'description', e.target.value)
                            }
                            className="w-full bg-surface-canvas border border-border-subtle rounded-md px-2.5 py-1.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary"
                          />
                        </td>
                        <td className="py-2.5 px-3">
                          <input
                            type="text"
                            inputMode="numeric"
                            placeholder="Qty"
                            value={row.quantity}
                            onChange={(e) =>
                              updateCostRow(
                                row.id,
                                'quantity',
                                sanitizeNumericInput(e.target.value, false)
                              )
                            }
                            className="w-full bg-surface-canvas border border-border-subtle rounded-md px-2.5 py-1.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary"
                          />
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="relative">
                            {selectedCurrency && (
                              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2.5 text-xs font-bold text-secondary">
                                {selectedCurrency.symbol}
                              </span>
                            )}
                            <input
                              type="text"
                              inputMode="decimal"
                              placeholder="Amount"
                              value={row.costs}
                              onChange={(e) =>
                                updateCostRow(
                                  row.id,
                                  'costs',
                                  sanitizeNumericInput(e.target.value)
                                )
                              }
                              className={`w-full bg-surface-canvas border border-border-subtle rounded-md ${
                                selectedCurrency
                                  ? selectedCurrency.symbol.length > 1
                                    ? 'pl-9'
                                    : 'pl-7'
                                  : 'pl-2.5'
                              } pr-2.5 py-1.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary`}
                            />
                          </div>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => removeCostRow(row.id)}
                            disabled={formData.costBreakdown.length <= 1}
                            title="Remove row"
                            className="p-1.5 rounded-lg text-error hover:bg-error-container disabled:opacity-30 disabled:pointer-events-none transition-colors"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelClass} htmlFor="intendedUseOfFunds">
                  Intended use of funds, if granted <span className="text-error">*</span>
                </label>
                <textarea
                  id="intendedUseOfFunds"
                  rows={3}
                  required
                  placeholder="Specify how the granted funds will be utilised"
                  value={formData.intendedUseOfFunds}
                  onChange={(e) => updateField('intendedUseOfFunds', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass} htmlFor="otherFundingSources">
                  Other funding sources
                </label>
                <textarea
                  id="otherFundingSources"
                  rows={3}
                  placeholder="List any other grants, donors, or internal contributions (if applicable)"
                  value={formData.otherFundingSources}
                  onChange={(e) => updateField('otherFundingSources', e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="border-b border-border-subtle pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                Section 3 • Step 4 of 4
              </span>
              <h2 className="font-headline-sm text-xl sm:text-2xl font-bold text-brand-navy-dark mt-1">
                Declaration &amp; Submission
              </h2>
            </div>

            {/* Verbatim Guarantee / Declaration Statement */}
            <div className="p-5 rounded-xl bg-teal-light/60 border border-secondary/30 space-y-4">
              <div className="flex items-center gap-2 text-brand-navy-dark font-bold text-sm">
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  verified_user
                </span>
                <span>Guarantee / Declaration</span>
              </div>
              <p className="text-xs sm:text-sm text-brand-navy-dark leading-relaxed">
                I hereby acknowledge that the information provided above is true to the best of my knowledge. I also assure that the funds would only be used for the stated purposes. In the eventuality of the funds received exceeds the requirements or the purposes stated are obsolete or no longer valid, I shall inform the trustees in writing. I take full responsibility for the stated activities and shall be accountable to the trustees with regard to the above application. I shall submit report on the expenses incurred and all relevant outcomes of the project and submit receipts/relevant documents to support all expenses as required.
              </p>
              <label className="flex items-start gap-3 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={formData.declarationAccepted}
                  onChange={(e) => updateField('declarationAccepted', e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-secondary focus:ring-secondary"
                />
                <span className="text-xs sm:text-sm font-semibold text-brand-navy-dark">
                  I agree and confirm the Guarantee / Declaration statement above.{' '}
                  <span className="text-error">*</span>
                </span>
              </label>
            </div>

            <div>
              <label className={labelClass} htmlFor="applicantName">
                Applicant Name <span className="text-error">*</span>
              </label>
              <input
                id="applicantName"
                type="text"
                required
                placeholder="Full name of applicant signing this form"
                value={formData.applicantName}
                onChange={(e) => updateField('applicantName', e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Digital Signature Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="font-label-lg text-sm font-semibold text-brand-navy-dark">
                  Applicant Signature (Digital Signature){' '}
                  <span className="text-error">*</span>
                </label>
                <button
                  type="button"
                  onClick={clearSignature}
                  className="text-xs font-semibold text-error hover:underline flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[15px]">ink_eraser</span>
                  <span>Clear Signature</span>
                </button>
              </div>
              <div className="rounded-xl border-2 border-dashed border-border-subtle bg-surface-canvas overflow-hidden">
                <canvas
                  ref={canvasRef}
                  width={600}
                  height={160}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="w-full h-40 cursor-crosshair touch-none bg-white"
                />
              </div>
              <p className="text-[11px] text-on-surface-variant mt-1">
                Sign inside the box above using your mouse, trackpad, or touch screen.
              </p>
            </div>

            {/* Official Note from Word Document */}
            <div className="p-4 rounded-xl bg-gold-light border border-accent-gold/40 text-xs text-brand-navy-dark space-y-1.5 leading-relaxed">
              <p className="font-bold">Note:</p>
              <p>
                • Clarifications regarding the filling of the application form and specific enquiries could be sought by email to{' '}
                <a href="mailto:info@risefoundationuk.com" className="text-secondary font-semibold underline">
                  info@risefoundationuk.com
                </a>
                .
              </p>
              <p>
                • The trustees reserve the right to make decisions on applications and are not obligated to explain the decisions taken.
              </p>
              <p>
                • Completed application forms are submitted to: <strong>The Chairman, Leicester</strong> (electronic copies:{' '}
                <a href="mailto:info@risefoundationuk.com" className="text-secondary font-semibold underline">
                  info@risefoundationuk.com
                </a>
                ).
              </p>
            </div>
          </div>
        )}

        {/* Navigation Footer Buttons */}
        <div className="pt-6 border-t border-border-subtle flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div>
            {step > 1 && (
              <button
                type="button"
                onClick={handlePrevious}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-semibold text-sm transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                <span>Previous</span>
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-lg bg-primary hover:bg-brand-navy-dark text-white font-bold text-sm shadow-sm transition-colors"
              >
                <span>Next</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleReview}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-white border border-primary text-primary hover:bg-surface-container font-semibold text-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">fact_check</span>
                  <span>Review Application</span>
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-lg bg-[#00b050] hover:bg-[#009242] text-white font-bold text-sm shadow-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">send</span>
                  <span>Submit Application</span>
                </button>
              </>
            )}
          </div>
        </div>
      </form>

      {/* Review Application Modal */}
      {showReview && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setShowReview(false)}
          className="fixed inset-0 z-50 bg-brand-navy-dark/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="px-6 py-4 bg-primary text-white flex items-center justify-between">
              <div>
                <h3 className="font-title-lg text-lg font-bold">
                  Review Application Summary
                </h3>
                <p className="text-xs text-slate-200">
                  Please verify all details before final submission
                </p>
              </div>
              <button
                type="button"
                aria-label="Close review"
                onClick={() => setShowReview(false)}
                className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 text-xs sm:text-sm">
              <div className="space-y-2">
                <h4 className="font-bold text-secondary uppercase tracking-wider text-xs border-b border-border-subtle pb-1">
                  Step 1 — Applicant &amp; Organisation Details
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-on-surface-variant">
                  <p><strong className="text-brand-navy-dark">Project:</strong> {formData.projectName}</p>
                  <p><strong className="text-brand-navy-dark">Organisation:</strong> {formData.organisationName}</p>
                  <p><strong className="text-brand-navy-dark">Project Lead:</strong> {formData.projectLead}</p>
                  <p><strong className="text-brand-navy-dark">Telephone:</strong> {formData.telephone}</p>
                  <p><strong className="text-brand-navy-dark">Email:</strong> {formData.email}</p>
                  <p className="sm:col-span-2"><strong className="text-brand-navy-dark">Address:</strong> {formData.address}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-secondary uppercase tracking-wider text-xs border-b border-border-subtle pb-1">
                  Step 2 — Project Details
                </h4>
                <div className="space-y-1.5 text-on-surface-variant">
                  <p><strong className="text-brand-navy-dark">Description:</strong> {formData.projectDescription}</p>
                  <p><strong className="text-brand-navy-dark">Background:</strong> {formData.background}</p>
                  <p><strong className="text-brand-navy-dark">Beneficiaries:</strong> {formData.beneficiaries}</p>
                  <p><strong className="text-brand-navy-dark">Interventions:</strong> {formData.interventions}</p>
                  <p><strong className="text-brand-navy-dark">Intended Outcomes:</strong> {formData.intendedOutcomes}</p>
                  <p><strong className="text-brand-navy-dark">Dates:</strong> {formData.proposedStartDate} to {formData.proposedEndDate}</p>
                  <p><strong className="text-brand-navy-dark">Monitoring:</strong> {formData.progressMonitoring}</p>
                  <p><strong className="text-brand-navy-dark">Success Measurement:</strong> {formData.successMeasurement}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-secondary uppercase tracking-wider text-xs border-b border-border-subtle pb-1">
                  Step 3 — Funding &amp; Financial Details
                </h4>
                <div className="space-y-1.5 text-on-surface-variant">
                  <p>
                    <strong className="text-brand-navy-dark">Country / Currency:</strong>{' '}
                    {selectedCurrency
                      ? `${selectedCurrency.country} (${selectedCurrency.currencyCode} ${selectedCurrency.symbol})`
                      : 'Not selected'}
                  </p>
                  <p><strong className="text-brand-navy-dark">Funding Details:</strong> {formData.fundingDetails}</p>
                  <p>
                    <strong className="text-brand-navy-dark">Estimated Costs:</strong>{' '}
                    {formatWithCurrency(formData.estimatedCosts, selectedCurrency)}
                  </p>
                  <p>
                    <strong className="text-brand-navy-dark">
                      Total Requested{selectedCurrency ? ` (${selectedCurrency.currencyCode})` : ''}:
                    </strong>{' '}
                    {formatWithCurrency(formData.totalAmountRequested, selectedCurrency)}
                  </p>
                  <p><strong className="text-brand-navy-dark">Intended Use:</strong> {formData.intendedUseOfFunds}</p>
                  {formData.otherFundingSources && (
                    <p><strong className="text-brand-navy-dark">Other Funding Sources:</strong> {formData.otherFundingSources}</p>
                  )}
                </div>
                <div className="mt-2 overflow-x-auto border border-border-subtle rounded-lg">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-surface-canvas font-bold">
                      <tr>
                        <th className="p-2">S.No</th>
                        <th className="p-2">Description</th>
                        <th className="p-2">Quantity</th>
                        <th className="p-2">
                          Costs{selectedCurrency ? ` (${selectedCurrency.symbol})` : ''}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {formData.costBreakdown.map((r, idx) => (
                        <tr key={r.id}>
                          <td className="p-2">{idx + 1}</td>
                          <td className="p-2">{r.description}</td>
                          <td className="p-2">{r.quantity}</td>
                          <td className="p-2">{formatWithCurrency(r.costs, selectedCurrency)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-secondary uppercase tracking-wider text-xs border-b border-border-subtle pb-1">
                  Step 4 — Declaration &amp; Signature
                </h4>
                <p className="text-on-surface-variant">
                  <strong className="text-brand-navy-dark">Applicant Name:</strong> {formData.applicantName}
                </p>
                {formData.signatureDataUrl && (
                  <div className="border border-border-subtle rounded-lg p-2 bg-surface-canvas inline-block">
                    <img src={formData.signatureDataUrl} alt="Applicant Signature" className="h-16 w-auto" />
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 border-t border-border-subtle bg-surface-canvas flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowReview(false)}
                className="px-5 py-2.5 rounded-lg bg-white border border-border-subtle text-brand-navy-dark font-semibold text-sm hover:bg-slate-50"
              >
                Back to Edit
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="px-6 py-2.5 rounded-lg bg-[#00b050] hover:bg-[#009242] text-white font-bold text-sm shadow-sm flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">send</span>
                <span>Confirm &amp; Submit Application</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';

type RoleTab = 'mentee' | 'mentor';

export default function CareerRegistration() {
  const [activeTab, setActiveTab] = useState<RoleTab>('mentee');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <div className="bg-surface-canvas rounded-2xl p-space-lg lg:p-space-xl shadow-md border border-border-subtle">
      {/* Interactive Segmented Toggle */}
      <div className="flex items-center justify-center mb-space-lg">
        <div className="inline-flex p-1 bg-surface-card rounded-xl shadow-sm border border-border-subtle">
          <button
            type="button"
            onClick={() => {
              setActiveTab('mentee');
              setSubmitted(false);
            }}
            className={`px-5 py-2.5 rounded-lg font-label-lg text-label-lg font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'mentee'
                ? 'bg-secondary text-white shadow-sm'
                : 'text-on-surface-variant hover:text-brand-navy-dark'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">school</span>
            <span>I am a Student / Mentee</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('mentor');
              setSubmitted(false);
            }}
            className={`px-5 py-2.5 rounded-lg font-label-lg text-label-lg font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'mentor'
                ? 'bg-primary text-white shadow-sm'
                : 'text-on-surface-variant hover:text-brand-navy-dark'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              workspace_premium
            </span>
            <span>I want to become a Mentor</span>
          </button>
        </div>
      </div>

      {/* Mentee Form */}
      {activeTab === 'mentee' ? (
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <div>
              <label
                className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
                htmlFor="student-name"
              >
                Full Name <span className="text-error">*</span>
              </label>
              <input
                id="student-name"
                type="text"
                required
                placeholder="e.g. Aaliyah Patel"
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
              />
            </div>
            <div>
              <label
                className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
                htmlFor="student-email"
              >
                Email Address <span className="text-error">*</span>
              </label>
              <input
                id="student-email"
                type="email"
                required
                placeholder="aaliyah@example.ac.uk"
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            <div>
              <label
                className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
                htmlFor="student-phone"
              >
                Contact Phone <span className="text-error">*</span>
              </label>
              <input
                id="student-phone"
                type="tel"
                required
                placeholder="07123 456789"
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
              />
            </div>
            <div>
              <label
                className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
                htmlFor="student-pathway"
              >
                Target Pathway <span className="text-error">*</span>
              </label>
              <select
                id="student-pathway"
                required
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
              >
                <option value="">Select track...</option>
                <option value="medicine">
                  Medicine &amp; Healthcare (NHS/Dentistry)
                </option>
                <option value="tech">STEM, Tech &amp; Engineering</option>
                <option value="law">Law, Corporate Finance &amp; Banking</option>
                <option value="general">
                  General Apprenticeship &amp; UCAS Guidance
                </option>
              </select>
            </div>
            <div>
              <label
                className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
                htmlFor="student-stage"
              >
                Current Education Stage <span className="text-error">*</span>
              </label>
              <select
                id="student-stage"
                required
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
              >
                <option value="">Select stage...</option>
                <option value="gcse">Year 10-11 (GCSE)</option>
                <option value="sixth-form">
                  Year 12-13 (Sixth Form / College)
                </option>
                <option value="university">Undergraduate University Student</option>
                <option value="graduate">Recent Graduate / Career Changer</option>
              </select>
            </div>
          </div>

          <div>
            <label
              className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
              htmlFor="student-notes"
            >
              How can RISE best support you? (Optional)
            </label>
            <textarea
              id="student-notes"
              rows={3}
              placeholder="Tell us if you need help with UCAT, UCAS personal statement critique, mock interview nerves, finding NHS work experience, etc."
              className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
              <span className="material-symbols-outlined text-secondary text-[18px]">
                lock
              </span>
              <span>
                100% confidential • Charity data protection guaranteed
              </span>
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary hover:bg-on-secondary-fixed-variant text-white font-label-lg text-label-lg px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-[20px]">send</span>
              <span>Submit Career Mentorship Request</span>
            </button>
          </div>
        </form>
      ) : (
        /* Mentor Form */
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <div>
              <label
                className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
                htmlFor="mentor-name"
              >
                Full Name <span className="text-error">*</span>
              </label>
              <input
                id="mentor-name"
                type="text"
                required
                placeholder="e.g. Dr. Rajesh Sharma"
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>
            <div>
              <label
                className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
                htmlFor="mentor-email"
              >
                Professional Email Address <span className="text-error">*</span>
              </label>
              <input
                id="mentor-email"
                type="email"
                required
                placeholder="rajesh@uhl-tr.nhs.uk"
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            <div>
              <label
                className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
                htmlFor="mentor-phone"
              >
                Phone Number <span className="text-error">*</span>
              </label>
              <input
                id="mentor-phone"
                type="tel"
                required
                placeholder="07987 654321"
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>
            <div>
              <label
                className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
                htmlFor="mentor-profession"
              >
                Current Role / Discipline <span className="text-error">*</span>
              </label>
              <input
                id="mentor-profession"
                type="text"
                required
                placeholder="e.g. NHS Registrar / Lead Cloud Architect"
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>
            <div>
              <label
                className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
                htmlFor="mentor-capacity"
              >
                Mentoring Availability <span className="text-error">*</span>
              </label>
              <select
                id="mentor-capacity"
                required
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              >
                <option value="">Select availability...</option>
                <option value="monthly-1hr">1 hour per month (Virtual)</option>
                <option value="biweekly">2 hours per month (Bi-weekly)</option>
                <option value="workshop-only">
                  Workshop / MMI Mock Circuit Days Only
                </option>
                <option value="ad-hoc">CV reviews only (Ad-hoc async)</option>
              </select>
            </div>
          </div>

          <div>
            <label
              className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
              htmlFor="mentor-bio"
            >
              Brief Background &amp; Areas of Expertise
            </label>
            <textarea
              id="mentor-bio"
              rows={3}
              placeholder="Tell us about your organization, years of experience, and whether you've previously run mock interviews or university admissions prep."
              className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
              <span className="material-symbols-outlined text-primary text-[18px]">
                verified_user
              </span>
              <span>
                All volunteer mentors undergo brief safeguarding verification
              </span>
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-brand-navy-dark text-white font-label-lg text-label-lg px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-[20px]">
                handshake
              </span>
              <span>Register as Volunteer Mentor</span>
            </button>
          </div>
        </form>
      )}

      {/* Feedback Notification Card */}
      {submitted && (
        <div className="mt-6 p-4 rounded-xl bg-teal-light text-secondary flex items-start gap-3">
          <span className="material-symbols-outlined text-[24px] text-secondary shrink-0">
            task_alt
          </span>
          <div>
            <div className="font-headline-sm text-[16px] font-bold text-brand-navy-dark">
              Thank You! Your Submission Has Been Received
            </div>
            <div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              A RISE Careers coordinator will review your profile and reach out
              within 3 to 5 business days via email/phone.
            </div>
          </div>
        </div>
      )}

      <div className="mt-space-lg pt-space-md border-t border-border-subtle text-center">
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          All RISE Foundation UK mentorship programmes are fully free, funded by
          charitable grants and volunteer clinicians. Registered Charity No.
          1190740.
        </p>
      </div>
    </div>
  );
}

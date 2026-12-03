import React, { useState } from 'react';

type RoleTab = 'student' | 'volunteer';

export default function CareerRegistration() {
  const [activeTab, setActiveTab] = useState<RoleTab>('student');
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
        <div className="flex flex-col sm:flex-row w-full sm:w-auto p-1 bg-surface-card rounded-xl shadow-sm border border-border-subtle gap-1 sm:gap-0">
          <button
            type="button"
            onClick={() => {
              setActiveTab('student');
              setSubmitted(false);
            }}
            className={`w-full sm:w-auto justify-center px-4 sm:px-5 py-2.5 rounded-lg font-label-lg text-xs sm:text-label-lg font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'student'
                ? 'bg-secondary text-white shadow-sm'
                : 'text-on-surface-variant hover:text-brand-navy-dark'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">school</span>
            <span>Student / Parent Registration</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('volunteer');
              setSubmitted(false);
            }}
            className={`w-full sm:w-auto justify-center px-4 sm:px-5 py-2.5 rounded-lg font-label-lg text-xs sm:text-label-lg font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'volunteer'
                ? 'bg-primary text-white shadow-sm'
                : 'text-on-surface-variant hover:text-brand-navy-dark'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              storefront
            </span>
            <span>Volunteer at a Career Stall</span>
          </button>
        </div>
      </div>

      {activeTab === 'student' ? (
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <div>
              <label
                className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
                htmlFor="student-name"
              >
                Student Full Name <span className="text-error">*</span>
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
                htmlFor="parent-name"
              >
                Accompanying Parent / Guardian Name <span className="text-error">*</span>
              </label>
              <input
                id="parent-name"
                type="text"
                required
                placeholder="Parents/guardians must accompany students"
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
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
                placeholder="name@example.co.uk"
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
              />
            </div>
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
                Career Stall Interest <span className="text-error">*</span>
              </label>
              <select
                id="student-pathway"
                required
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
              >
                <option value="">Select field of interest...</option>
                <option value="medicine">Medicine &amp; Healthcare</option>
                <option value="computer-science">Computer Science &amp; Tech</option>
                <option value="economics">Economics &amp; Finance</option>
                <option value="multiple">Exploring Multiple Subjects &amp; Degrees</option>
              </select>
            </div>
          </div>

          <div>
            <label
              className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
              htmlFor="student-notes"
            >
              Questions on Subjects, Grades, or University Pathways (Optional)
            </label>
            <textarea
              id="student-notes"
              rows={3}
              placeholder="Share your current school year and any subjects or university courses you would like guidance on..."
              className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
              <span className="material-symbols-outlined text-secondary text-[18px]">
                supervisor_account
              </span>
              <span>
                Free annual workshop • Parental supervision required
              </span>
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary hover:bg-on-secondary-fixed-variant text-white font-label-lg text-label-lg px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-[20px]">send</span>
              <span>Register Interest for Workshop</span>
            </button>
          </div>
        </form>
      ) : (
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
                Email Address <span className="text-error">*</span>
              </label>
              <input
                id="mentor-email"
                type="email"
                required
                placeholder="name@example.co.uk"
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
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
                Profession / Career Stall Field <span className="text-error">*</span>
              </label>
              <input
                id="mentor-profession"
                type="text"
                required
                placeholder="e.g. Medicine, Computer Science, Economics"
                className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>
          </div>

          <div>
            <label
              className="block font-label-lg text-label-lg text-brand-navy-dark font-medium mb-1.5"
              htmlFor="mentor-bio"
            >
              Experience &amp; Insights You Can Share
            </label>
            <textarea
              id="mentor-bio"
              rows={3}
              placeholder="Tell us about your career background and the university or industry guidance you can offer students at our workshop stalls..."
              className="w-full px-4 py-3 bg-white border border-border-subtle rounded-lg font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
              <span className="material-symbols-outlined text-primary text-[18px]">
                verified_user
              </span>
              <span>Volunteer-led workshop sessions in Leicestershire</span>
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-brand-navy-dark text-white font-label-lg text-label-lg px-8 py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-[20px]">
                handshake
              </span>
              <span>Offer to Host a Stall</span>
            </button>
          </div>
        </form>
      )}

      {submitted && (
        <div className="mt-6 p-4 rounded-xl bg-teal-light text-secondary flex items-start gap-3">
          <span className="material-symbols-outlined text-[24px] text-secondary shrink-0">
            task_alt
          </span>
          <div>
            <div className="font-headline-sm text-[16px] font-bold text-brand-navy-dark">
              Thank You! Your Registration Has Been Received
            </div>
            <div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              Our RISE Career Guidance team will follow up with upcoming workshop details via email or phone.
            </div>
          </div>
        </div>
      )}

      <div className="mt-space-lg pt-space-md border-t border-border-subtle text-center">
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          FREE annual Career Guidance Workshop • RISE Foundation UK (Registered Charity No. 1190740).
        </p>
      </div>
    </div>
  );
}

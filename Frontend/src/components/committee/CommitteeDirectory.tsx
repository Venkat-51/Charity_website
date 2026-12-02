import React, { useEffect, useState } from 'react';
import { COMMITTEE_MEMBERS, type CommitteeMember } from '../../data/committee';

type FilterCategory = 'all' | 'executive' | 'trustees';

export default function CommitteeDirectory() {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [selectedMember, setSelectedMember] = useState<CommitteeMember | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedMember(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedMember ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedMember]);

  const filteredMembers = COMMITTEE_MEMBERS.filter(
    (member) => filter === 'all' || member.category === filter
  );

  const filterButtons: { key: FilterCategory; label: string }[] = [
    { key: 'all', label: 'All Members (10)' },
    { key: 'executive', label: 'Executive Officers (4)' },
    { key: 'trustees', label: 'Board of Trustees (6)' },
  ];

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-extrabold text-brand-deepBlue uppercase tracking-wider">
            EXECUTIVE COMMITTEE &amp; TRUSTEES
          </h2>
          <div className="section-accent-line" />
          <p className="text-xs sm:text-sm text-slate-500 mt-3 max-w-xl mx-auto">
            Providing clinical stewardship, community welfare oversight, and professional guidance.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pb-2">
          {filterButtons.map((btn) => {
            const isActive = filter === btn.key;
            return (
              <button
                key={btn.key}
                type="button"
                onClick={() => setFilter(btn.key)}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-brand-deepBlue text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMembers.map((member) => (
            <article
              key={member.id}
              className="bg-white rounded-xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 p-6 flex flex-col relative"
            >
              <div className="flex justify-center mb-5 mt-2">
                <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-slate-100 shadow-sm flex items-center justify-center bg-slate-50">
                  <img
                    src={member.cardImage}
                    alt={`${member.name} - ${member.role}`}
                    className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </div>

              <div className="text-center mb-4">
                <h3 className="text-xl font-bold text-brand-navy tracking-tight">
                  {member.name}
                </h3>
                <p
                  className={`text-xs font-semibold mt-1 uppercase tracking-wider ${
                    member.category === 'executive' ? 'text-sky-700' : 'text-emerald-800'
                  }`}
                >
                  {member.role}
                </p>
                {member.hasSocials && (
                  <div className="flex items-center justify-center gap-3 mt-3 text-slate-400">
                    <a
                      className="hover:text-[#0a66c2] transition-colors p-1"
                      href="#committee"
                      title="LinkedIn"
                      aria-label="LinkedIn"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    </a>
                    <a
                      className="hover:text-[#1877f2] transition-colors p-1"
                      href="#committee"
                      title="Facebook"
                      aria-label="Facebook"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </a>
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-600 text-center leading-relaxed mb-6 flex-grow">
                {member.summary}
              </p>

              <div className="pt-4 border-t border-slate-100 mt-auto text-center">
                <button
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-slate-800 hover:text-emerald-600 transition-colors group focus:outline-none"
                >
                  <span>View more details</span>
                  <span className="material-symbols-outlined text-[18px] text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Member Details Modal */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-member-name"
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 overflow-y-auto bg-brand-navy-dark/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-slate-200"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>

            <div className="flex items-center gap-4 border-b border-slate-100 pb-5 mb-5">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-100 border-2 border-slate-200 shrink-0">
                <img
                  src={selectedMember.cardImage}
                  alt={selectedMember.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <span
                  className="inline-block px-2.5 py-0.5 text-white text-[10px] font-bold tracking-wider uppercase rounded mb-1"
                  style={{ backgroundColor: selectedMember.badgeColor }}
                >
                  {selectedMember.roleBadge}
                </span>
                <h3 id="modal-member-name" className="text-xl font-bold text-brand-deepBlue">
                  {selectedMember.name}
                </h3>
                <p className="text-xs font-semibold text-brand-accentBlue">
                  {selectedMember.role}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {selectedMember.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-emerald-600">
                  verified
                </span>
                RISE Foundation UK • Charity No. 1190740
              </span>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm rounded-lg font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

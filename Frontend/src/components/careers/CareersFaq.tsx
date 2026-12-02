import React, { useState } from 'react';
import { CAREERS_FAQS } from '../../data/careers';

export default function CareersFaq() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {CAREERS_FAQS.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="bg-surface-card rounded-xl p-space-md shadow-sm">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="w-full flex items-center justify-between text-left font-title-lg text-title-lg text-brand-navy-dark font-semibold"
            >
              <span>{faq.question}</span>
              <span className="material-symbols-outlined text-secondary transition-transform">
                {isOpen ? 'expand_less' : 'expand_more'}
              </span>
            </button>
            {isOpen && (
              <div className="pt-3 font-body-md text-body-md text-on-surface-variant">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

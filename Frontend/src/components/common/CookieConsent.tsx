import React, { useEffect, useState } from 'react';

interface ConsentPreferences {
  necessary: true;
  functional: boolean;
  analytics: boolean;
  performance: boolean;
  advertisement: boolean;
  updatedAt?: string;
}

const STORAGE_KEY = 'rise_cookie_consent';

const DEFAULT_PREFERENCES: ConsentPreferences = {
  necessary: true,
  functional: false,
  analytics: false,
  performance: false,
  advertisement: false,
};

interface CategoryItem {
  key: 'necessary' | 'functional' | 'analytics' | 'performance' | 'advertisement';
  title: string;
  description: string;
  alwaysActive?: boolean;
}

const CATEGORIES: CategoryItem[] = [
  {
    key: 'necessary',
    title: 'Necessary',
    description:
      'Necessary cookies are required to enable the basic features of this site, such as providing secure log-in or adjusting your consent preferences. These cookies do not store any personally identifiable data.',
    alwaysActive: true,
  },
  {
    key: 'functional',
    title: 'Functional',
    description:
      'Functional cookies help perform certain functionalities like sharing the content of the website on social media platforms, collecting feedback, and other third-party features.',
  },
  {
    key: 'analytics',
    title: 'Analytics',
    description:
      'Analytical cookies are used to understand how visitors interact with the website. These cookies help provide information on metrics such as the number of visitors, bounce rate, traffic source, etc.',
  },
  {
    key: 'performance',
    title: 'Performance',
    description:
      'Performance cookies are used to understand and analyse the key performance indexes of the website which helps in delivering a better user experience for the visitors.',
  },
  {
    key: 'advertisement',
    title: 'Advertisement',
    description:
      'Advertisement cookies are used to provide visitors with customised advertisements based on the pages you visited previously and to analyse the effectiveness of the ad campaigns.',
  },
];

function persistConsent(prefs: ConsentPreferences) {
  const payload: ConsentPreferences = {
    ...prefs,
    necessary: true,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage errors in private browsing
  }
  try {
    document.cookie = `${STORAGE_KEY}=${encodeURIComponent(
      JSON.stringify(payload)
    )}; path=/; max-age=15552000; SameSite=Lax`;
  } catch {
    // Ignore cookie errors
  }
}

export default function CookieConsent() {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [showMoreIntro, setShowMoreIntro] = useState<boolean>(true);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    necessary: true,
  });
  const [prefs, setPrefs] = useState<ConsentPreferences>(DEFAULT_PREFERENCES);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ConsentPreferences>;
        setPrefs({
          necessary: true,
          functional: Boolean(parsed.functional),
          analytics: Boolean(parsed.analytics),
          performance: Boolean(parsed.performance),
          advertisement: Boolean(parsed.advertisement),
        });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!showModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showModal]);

  const handleAcceptAll = () => {
    const next: ConsentPreferences = {
      necessary: true,
      functional: true,
      analytics: true,
      performance: true,
      advertisement: true,
    };
    setPrefs(next);
    persistConsent(next);
    setShowModal(false);
  };

  const handleRejectAll = () => {
    const next: ConsentPreferences = { ...DEFAULT_PREFERENCES };
    setPrefs(next);
    persistConsent(next);
    setShowModal(false);
  };

  const handleSavePreferences = () => {
    persistConsent(prefs);
    setShowModal(false);
  };

  const toggleCategory = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const togglePreference = (
    key: 'functional' | 'analytics' | 'performance' | 'advertisement'
  ) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      {/* Simple Floating Cookie Icon */}
      {!showModal && (
        <button
          type="button"
          onClick={() => setShowModal(true)}
          aria-label="Customise Consent Preferences"
          title="Customise Consent Preferences"
          className="fixed bottom-4 left-4 z-40 w-11 h-11 rounded-full bg-brand-navy-dark hover:bg-primary-container text-white shadow-lg border border-white/15 flex items-center justify-center transition-transform hover:scale-105"
        >
          <span className="material-symbols-outlined text-[22px]">cookie</span>
        </button>
      )}

      {/* Customise Consent Preferences Modal */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-consent-modal-title"
          className="fixed inset-0 z-50 bg-brand-navy-dark/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 flex flex-col max-h-[88vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2
                id="cookie-consent-modal-title"
                className="text-base sm:text-lg font-bold text-brand-navy-dark"
              >
                Customise Consent Preferences
              </h2>
              <button
                type="button"
                aria-label="Close consent preferences"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="px-6 py-4 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <div className="space-y-3">
                <p>
                  We use cookies to help you navigate efficiently and perform certain functions. You will find detailed information about all cookies under each consent category below.
                </p>
                {showMoreIntro && (
                  <>
                    <p>
                      The cookies that are categorised as &ldquo;Necessary&rdquo; are stored on your browser as they are essential for enabling the basic functionalities of the site.
                    </p>
                    <p>
                      We also use third-party cookies that help us analyse how you use this website, store your preferences, and provide the content and advertisements that are relevant to you. These cookies will only be stored in your browser with your prior consent.
                    </p>
                    <p>
                      You can choose to enable or disable some or all of these cookies but disabling some of them may affect your browsing experience.
                    </p>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setShowMoreIntro((prev) => !prev)}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  {showMoreIntro ? 'Show less' : 'Show more'}
                </button>
              </div>

              {/* Cookie Categories Accordion */}
              <div className="divide-y divide-slate-200 border-t border-slate-200 pt-2">
                {CATEGORIES.map((cat) => {
                  const isOpen = Boolean(expanded[cat.key]);
                  const isChecked = cat.alwaysActive
                    ? true
                    : prefs[cat.key as 'functional' | 'analytics' | 'performance' | 'advertisement'];

                  return (
                    <div key={cat.key} className="py-3.5">
                      <div className="flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => toggleCategory(cat.key)}
                          aria-expanded={isOpen}
                          className="flex items-center gap-2 text-left font-bold text-brand-navy-dark text-sm hover:text-secondary transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px] text-slate-500">
                            {isOpen ? 'expand_more' : 'chevron_right'}
                          </span>
                          <span>{cat.title}</span>
                        </button>

                        {cat.alwaysActive ? (
                          <span className="text-xs font-bold text-secondary shrink-0">
                            Always Active
                          </span>
                        ) : (
                          <button
                            type="button"
                            role="switch"
                            aria-checked={isChecked}
                            aria-label={`Toggle ${cat.title} cookies`}
                            onClick={() =>
                              togglePreference(
                                cat.key as
                                  | 'functional'
                                  | 'analytics'
                                  | 'performance'
                                  | 'advertisement'
                              )
                            }
                            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                              isChecked ? 'bg-secondary' : 'bg-slate-300'
                            }`}
                          >
                            <span
                              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                                isChecked ? 'translate-x-4' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {isOpen && (
                        <p className="mt-2 pl-6 text-xs text-slate-600 leading-relaxed">
                          {cat.description}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/70 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={handleRejectAll}
                className="px-4 py-2.5 rounded-lg border border-primary/40 bg-white hover:bg-slate-50 text-primary text-xs font-semibold transition-colors"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={handleSavePreferences}
                className="px-4 py-2.5 rounded-lg border border-primary/40 bg-white hover:bg-slate-50 text-primary text-xs font-semibold transition-colors"
              >
                Save My Preferences
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-white text-xs font-bold transition-colors shadow-sm"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

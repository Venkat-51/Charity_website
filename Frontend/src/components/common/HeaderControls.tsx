import React, { useEffect, useMemo, useState } from 'react';
import { NAV_LINKS, SEARCH_INDEX, SITE_INFO } from '../../data/navigation';

interface HeaderControlsProps {
  currentPath: string;
}

export default function HeaderControls({ currentPath }: HeaderControlsProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_INDEX;
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <div className="flex items-center space-x-2 xl:space-x-3 shrink-0">
        <button
          aria-label="Search site"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-slate-600 hover:text-primary hover:bg-slate-100 transition-colors"
          type="button"
          onClick={() => setSearchOpen(true)}
        >
          <span className="material-symbols-outlined text-[20px]">search</span>
        </button>

        <a
          className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#e8971f] hover:bg-[#d48515] text-white font-bold text-xs xl:text-sm whitespace-nowrap shadow-sm transition-all active:scale-95"
          href="/donate"
        >
          <span className="material-symbols-outlined text-[18px]">favorite</span>
          <span>Donate Now</span>
        </a>

        <button
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors ml-1"
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className="material-symbols-outlined text-[24px]">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute inset-x-0 top-full z-40 bg-white border-b border-slate-200 px-4 sm:px-6 py-4 shadow-xl max-h-[calc(100vh-100px)] overflow-y-auto">
          <nav className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === '/'
                  ? currentPath === '/'
                  : currentPath.startsWith(link.href);
              return (
                <div key={link.key} className="flex flex-col gap-1">
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2 px-3 rounded-lg transition-colors ${isActive
                        ? 'bg-emerald-50 text-emerald-700 font-bold'
                        : 'hover:bg-slate-50 hover:text-emerald-600'
                      }`}
                  >
                    {link.label}
                  </a>
                  {link.children && link.children.length > 0 && (
                    <div className="pl-4 flex flex-col gap-1 border-l-2 border-slate-100 ml-3">
                      {link.children.map((child) => {
                        const isChildActive = currentPath.startsWith(child.href);
                        return (
                          <a
                            key={child.key}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className={`py-1.5 px-3 rounded-lg text-xs transition-colors ${isChildActive
                                ? 'bg-emerald-50 text-emerald-700 font-bold'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-600'
                              }`}
                          >
                            {child.label}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
            <a
              href="/donate"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 bg-[#e8971f] hover:bg-[#d48515] text-white font-bold px-4 py-2.5 rounded-lg shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]">favorite</span>
              <span>Donate Now</span>
            </a>
          </nav>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-brand-navy-dark/60 backdrop-blur-sm flex items-start justify-center pt-24 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search RISE Foundation UK"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200">
              <span className="material-symbols-outlined text-slate-400">search</span>
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search MMI 2026, committee, funding & applications..."
                className="w-full text-sm text-brand-navy-dark placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
              {filteredResults.length > 0 ? (
                filteredResults.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setSearchOpen(false)}
                    className="block px-5 py-3.5 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-primary">{item.title}</span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-light text-secondary">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{item.description}</p>
                  </a>
                ))
              ) : (
                <div className="px-5 py-8 text-center text-sm text-slate-500">
                  No matching pages found for &ldquo;{query}&rdquo;.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

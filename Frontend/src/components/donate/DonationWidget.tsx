import React, { useState } from 'react';
import { SITE_INFO } from '../../data/navigation';

type Frequency = 'one-off' | 'monthly';

interface PresetTier {
  amount: number;
  label: string;
  impact: string;
}

const PRESET_TIERS: PresetTier[] = [
  {
    amount: 10,
    label: 'Starter Supporter',
    impact: 'Provides printed MMI revision & health literacy packs for local students.',
  },
  {
    amount: 25,
    label: 'Youth Mentor',
    impact: 'Subsidises a youth MMI practice interview station & 1-on-1 doctor debrief.',
  },
  {
    amount: 50,
    label: 'Community Health',
    impact: 'Funds blood pressure & diabetes screening supplies for a neighbourhood clinic.',
  },
  {
    amount: 100,
    label: 'Civic Champion',
    impact: 'Supports Winter Warmth & nutritional pantry parcels for vulnerable families.',
  },
];

export default function DonationWidget() {
  const [frequency, setFrequency] = useState<Frequency>('one-off');
  const [selectedAmount, setSelectedAmount] = useState<number>(25);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [giftAid, setGiftAid] = useState<boolean>(true);

  const effectiveAmount =
    customAmount.trim() !== '' && !Number.isNaN(Number(customAmount)) && Number(customAmount) > 0
      ? Number(customAmount)
      : selectedAmount;

  const giftAidTotal = (effectiveAmount * 1.25).toFixed(2);
  const activeTier = PRESET_TIERS.find((t) => t.amount === effectiveAmount);

  return (
    <div className="bg-surface-card rounded-2xl p-6 sm:p-8 shadow-md border border-border-subtle">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-subtle">
        <div>
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
            Transparent Donation Pathway
          </span>
          <h2 className="font-headline-md text-2xl font-bold text-brand-navy-dark mt-1">
            Make a Direct Contribution
          </h2>
        </div>

        {/* Frequency Segmented Toggle */}
        <div className="inline-flex p-1 bg-surface-canvas rounded-xl border border-border-subtle self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setFrequency('one-off')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              frequency === 'one-off'
                ? 'bg-primary text-white shadow-sm'
                : 'text-on-surface-variant hover:text-brand-navy-dark'
            }`}
          >
            One-Off
          </button>
          <button
            type="button"
            onClick={() => setFrequency('monthly')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              frequency === 'monthly'
                ? 'bg-secondary text-white shadow-sm'
                : 'text-on-surface-variant hover:text-brand-navy-dark'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Preset Value Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6">
        {PRESET_TIERS.map((tier) => {
          const isSelected = customAmount.trim() === '' && selectedAmount === tier.amount;
          return (
            <button
              key={tier.amount}
              type="button"
              onClick={() => {
                setSelectedAmount(tier.amount);
                setCustomAmount('');
              }}
              className={`text-left p-4 rounded-xl transition-all border-2 flex flex-col justify-between gap-2 ${
                isSelected
                  ? 'border-primary bg-teal-light/60 shadow-sm'
                  : 'border-border-subtle bg-surface hover:border-secondary/50'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-2xl font-extrabold text-brand-navy-dark">
                  £{tier.amount}
                  {frequency === 'monthly' && (
                    <span className="text-xs font-medium text-on-surface-variant"> /mo</span>
                  )}
                </span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-primary text-white'
                      : 'bg-surface-container text-primary'
                  }`}
                >
                  {tier.label}
                </span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {tier.impact}
              </p>
            </button>
          );
        })}
      </div>

      {/* Custom Amount Input */}
      <div className="mt-5">
        <label
          htmlFor="custom-donation-amount"
          className="block font-label-lg text-label-lg text-brand-navy-dark mb-1.5"
        >
          Or enter a custom amount (£ GBP)
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-brand-navy-dark">
            £
          </span>
          <input
            id="custom-donation-amount"
            type="number"
            min="1"
            step="1"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder="Enter custom amount (e.g. 75)"
            className="w-full pl-9 pr-4 py-3 bg-surface-canvas border border-border-subtle rounded-lg font-body-md text-brand-navy-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
          />
        </div>
      </div>

      {/* Gift Aid Toggle */}
      <div className="mt-5 p-4 rounded-xl bg-gold-light border border-accent-gold/40 flex items-start gap-3">
        <input
          id="gift-aid-toggle"
          type="checkbox"
          checked={giftAid}
          onChange={(e) => setGiftAid(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-secondary focus:ring-secondary"
        />
        <label htmlFor="gift-aid-toggle" className="text-xs text-brand-navy-dark leading-relaxed cursor-pointer">
          <strong className="font-bold">Boost your donation by 25% with Gift Aid at no extra cost.</strong>{' '}
          I am a UK taxpayer and would like RISE Foundation UK (Charity No. {SITE_INFO.charityNumber}) to reclaim Gift Aid on my{' '}
          <strong>£{effectiveAmount.toFixed(2)}</strong> donation, making it worth{' '}
          <strong className="text-secondary">£{giftAidTotal}</strong>.
        </label>
      </div>

      {/* Active Impact Summary */}
      <div className="mt-5 p-3.5 rounded-xl bg-surface-container-low flex items-center gap-3 text-xs text-primary">
        <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">
          volunteer_activism
        </span>
        <span>
          {activeTier
            ? activeTier.impact
            : `Your £${effectiveAmount.toFixed(2)} ${frequency === 'monthly' ? 'monthly ' : ''}gift directly funds RISE Foundation UK's education, health, and community relief work.`}
        </span>
      </div>

      {/* Primary Checkout CTA */}
      <div className="mt-6 flex flex-col gap-3">
        <a
          href={SITE_INFO.donateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-6 rounded-xl bg-[#e8971f] hover:bg-[#d48515] text-white font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-[20px]">favorite</span>
          <span>
            Donate £{effectiveAmount.toFixed(2)}
            {frequency === 'monthly' ? ' / month' : ''} via PayPal or Card
          </span>
          <span className="material-symbols-outlined text-[18px]">open_in_new</span>
        </a>
        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-on-surface-variant">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-secondary text-[15px]">lock</span>
            Secure PayPal, Debit &amp; Credit Card Checkout
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-secondary text-[15px]">verified</span>
            100% Volunteer Run • £0 Admin Overhead
          </span>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';

const TOPICS = [
  'General Enquiry',
  'MMI Practice Day',
  'Volunteering',
  'NHS / School Partner',
  'Donations & Aid',
  'Youth Mentoring',
];

export default function ContactForm() {
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      form.reset();
      setSelectedTopic(TOPICS[0]);
    }, 700);
  };

  return (
    <div className="bg-surface-card rounded-xl p-space-lg md:p-space-xl shadow-sm relative">
      <div className="border-b border-border-subtle pb-space-md mb-space-lg">
        <h2 className="font-headline-sm text-headline-sm text-brand-navy-dark font-bold">
          Send us a Message
        </h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
          Fill in the form below and an appropriate volunteer lead or coordinator
          will get back to you promptly.
        </p>
      </div>

      <form className="flex flex-col gap-space-md" onSubmit={handleSubmit}>
        <div>
          <label className="block font-label-lg text-label-lg text-brand-navy-dark mb-2">
            Enquiry Topic <span className="text-error">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {TOPICS.map((topic) => {
              const isActive = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`text-left px-3 py-2.5 rounded-lg text-label-sm font-label-sm transition-all ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'bg-surface hover:bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
          <input type="hidden" name="enquiry_topic" value={selectedTopic} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
          <div>
            <label
              className="block font-label-lg text-label-lg text-brand-navy-dark mb-1.5"
              htmlFor="fullName"
            >
              Full Name <span className="text-error">*</span>
            </label>
            <input
              id="fullName"
              name="full_name"
              type="text"
              required
              placeholder="e.g. Dr. Harpreet Kaur"
              className="w-full bg-surface-canvas rounded-lg px-3.5 py-2.5 font-body-md text-body-md text-brand-navy-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary transition-all placeholder:text-outline"
            />
          </div>
          <div>
            <label
              className="block font-label-lg text-label-lg text-brand-navy-dark mb-1.5"
              htmlFor="emailAddress"
            >
              Email Address <span className="text-error">*</span>
            </label>
            <input
              id="emailAddress"
              name="email"
              type="email"
              required
              placeholder="name@example.co.uk"
              className="w-full bg-surface-canvas rounded-lg px-3.5 py-2.5 font-body-md text-body-md text-brand-navy-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary transition-all placeholder:text-outline"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
          <div>
            <label
              className="block font-label-lg text-label-lg text-brand-navy-dark mb-1.5"
              htmlFor="phoneNumber"
            >
              Phone Number{' '}
              <span className="text-outline font-normal text-label-sm">
                (Optional)
              </span>
            </label>
            <input
              id="phoneNumber"
              name="phone"
              type="tel"
              placeholder="e.g. 07123 456789"
              className="w-full bg-surface-canvas rounded-lg px-3.5 py-2.5 font-body-md text-body-md text-brand-navy-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary transition-all placeholder:text-outline"
            />
          </div>
          <div>
            <label
              className="block font-label-lg text-label-lg text-brand-navy-dark mb-1.5"
              htmlFor="organization"
            >
              School / NHS Trust{' '}
              <span className="text-outline font-normal text-label-sm">
                (Optional)
              </span>
            </label>
            <input
              id="organization"
              name="organization"
              type="text"
              placeholder="e.g. University of Leicester / UHL"
              className="w-full bg-surface-canvas rounded-lg px-3.5 py-2.5 font-body-md text-body-md text-brand-navy-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary transition-all placeholder:text-outline"
            />
          </div>
        </div>

        <div>
          <label
            className="block font-label-lg text-label-lg text-brand-navy-dark mb-1.5"
            htmlFor="messageText"
          >
            Message <span className="text-error">*</span>
          </label>
          <textarea
            id="messageText"
            name="message"
            rows={4}
            required
            placeholder="How can we help you? Please specify any upcoming dates, student requirements, or volunteer queries..."
            className="w-full bg-surface-canvas rounded-lg p-3.5 font-body-md text-body-md text-brand-navy-dark focus:bg-white focus:outline-none focus:ring-2 focus:ring-secondary transition-all placeholder:text-outline resize-none"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
          <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
            <span className="material-symbols-outlined text-[18px] text-secondary">
              verified_user
            </span>
            <span>We respect your privacy. Details are never shared.</span>
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className={`inline-flex items-center justify-center gap-2 text-white font-label-lg text-label-lg px-7 py-3 rounded-lg shadow-sm transition-all active:scale-95 font-semibold cursor-pointer shrink-0 ${
              status === 'sent'
                ? 'bg-primary'
                : 'bg-[#00b050] hover:bg-[#009242]'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">
              {status === 'sent' ? 'check' : 'send'}
            </span>
            <span>
              {status === 'sending'
                ? 'Sending...'
                : status === 'sent'
                  ? 'Message Sent'
                  : 'Send Message'}
            </span>
          </button>
        </div>

        {status === 'sent' && (
          <div className="p-4 rounded-lg bg-green-light text-secondary font-body-sm text-body-sm flex items-start gap-3 mt-2">
            <span className="material-symbols-outlined text-[22px] shrink-0">
              check_circle
            </span>
            <div>
              <div className="font-bold">Thank you for reaching out!</div>
              <div>
                Your inquiry has been routed to our volunteer coordination team.
                We will review your message and reply within 24 hours.
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

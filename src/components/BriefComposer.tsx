import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  ABOUT,
  BRAND,
  ENQUIRY_EVENT_TYPES,
  EnquiryFormState,
  SERVICE_CHECKLIST,
  buildMailtoUrl,
  buildWhatsAppUrl,
  composeEventBriefMessage,
} from '../data/nidhasContent';
import { NidhasEmblem } from './NidhasEmblem';

type CopyKey = 'primaryPhone' | 'secondaryPhone' | 'email';

export const BriefComposer: React.FC = () => {
  const [form, setForm] = useState<EnquiryFormState>({
    name: '',
    phone: '',
    eventType: ENQUIRY_EVENT_TYPES[0],
    eventDate: '',
    city: 'Hyderabad',
    staffNeeded: '',
    services: ['Trained volunteers & manpower', 'On-ground event support'],
    notes: '',
  });
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const [announcement, setAnnouncement] = useState<string>('');

  const composedMessage = useMemo(() => composeEventBriefMessage(form), [form]);
  const primaryWaUrl = useMemo(
    () => buildWhatsAppUrl(BRAND.primaryPhoneRaw, composedMessage),
    [composedMessage],
  );
  const secondaryWaUrl = useMemo(
    () => buildWhatsAppUrl(BRAND.secondaryPhoneRaw, composedMessage),
    [composedMessage],
  );
  const mailtoUrl = useMemo(
    () => buildMailtoUrl(form, composedMessage),
    [form, composedMessage],
  );

  const toggleService = (service: string) => {
    setForm((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((item) => item !== service)
          : [...prev.services, service],
      };
    });
  };

  const handleCopy = async (key: CopyKey, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    setAnnouncement(`${label} copied to clipboard`);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2400);
  };

  return (
    <section
      id="enquire"
      aria-labelledby="enquire-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="sr-only" aria-live="polite" role="status">
        {announcement}
      </div>

      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="reveal-block mx-auto flex max-w-2xl flex-col items-center text-center">
          <NidhasEmblem size={90} decorative className="mb-6" />
          <p className="eyebrow">GET A QUOTE</p>
          <h2
            id="enquire-heading"
            className="font-display mt-3 text-[clamp(2.1rem,4.6vw,3.25rem)] leading-[1.1] font-bold text-[#5B1533]"
          >
            Let&apos;s Create Your Next Moment
          </h2>
          <p className="mt-4 max-w-lg text-[1.02rem] leading-relaxed text-[#4A443E]">
            Share your event details below to send a ready-formatted enquiry on
            WhatsApp or email.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Enquiry Form (name, phone, event type, date, city, staff needed) */}
          <div className="reveal-block rounded-sm border border-[#B59449]/40 border-t-[3px] border-t-[#5B1533] bg-[#FCFBF7] p-6 shadow-[0_14px_38px_-24px_rgba(31,29,26,0.22)] sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-4 border-b border-[#B59449]/25 pb-4">
              <div>
                <p className="eyebrow">ENQUIRY FORM</p>
                <h3 className="font-display mt-1 text-[1.45rem] font-semibold text-[#1F1D1A]">
                  Tell us about your event
                </h3>
              </div>
              <Sparkles
                size={20}
                aria-hidden="true"
                className="shrink-0 text-[#B59449]"
              />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.open(primaryWaUrl, '_blank', 'noopener,noreferrer');
              }}
              className="mt-6 space-y-5"
            >
              {/* Name & Phone */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquire-name"
                    className="mb-1.5 block text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="enquire-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="min-h-[46px] w-full rounded-sm border border-[#B59449]/45 bg-[#F7F5EF] px-3.5 text-[0.98rem] text-[#1F1D1A] placeholder:text-[#787066] transition-colors focus:border-[#5B1533] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquire-phone"
                    className="mb-1.5 block text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase"
                  >
                    Phone
                  </label>
                  <input
                    id="enquire-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="+91 ..."
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="min-h-[46px] w-full rounded-sm border border-[#B59449]/45 bg-[#F7F5EF] px-3.5 text-[0.98rem] text-[#1F1D1A] placeholder:text-[#787066] transition-colors focus:border-[#5B1533] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Event Type & Date */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquire-type"
                    className="mb-1.5 block text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase"
                  >
                    Event Type
                  </label>
                  <div className="relative">
                    <select
                      id="enquire-type"
                      name="eventType"
                      value={form.eventType}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          eventType: e.target.value,
                        }))
                      }
                      className="h-[46px] w-full appearance-none rounded-sm border border-[#B59449]/45 bg-[#F7F5EF] py-0 pr-10 pl-3.5 text-[0.98rem] text-[#1F1D1A] transition-colors focus:border-[#5B1533] focus:bg-white focus:outline-none"
                    >
                      {ENQUIRY_EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[#7A5F21]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquire-date"
                    className="mb-1.5 block text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase"
                  >
                    Event Date
                  </label>
                  <input
                    id="enquire-date"
                    name="eventDate"
                    type="date"
                    value={form.eventDate}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        eventDate: e.target.value,
                      }))
                    }
                    className="min-h-[46px] w-full rounded-sm border border-[#B59449]/45 bg-[#F7F5EF] px-3.5 text-[0.98rem] text-[#1F1D1A] transition-colors focus:border-[#5B1533] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* City & Staff Needed */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquire-city"
                    className="mb-1.5 block text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase"
                  >
                    City / Venue Area
                  </label>
                  <input
                    id="enquire-city"
                    name="city"
                    type="text"
                    placeholder="Hyderabad / HITEC City"
                    value={form.city}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, city: e.target.value }))
                    }
                    className="min-h-[46px] w-full rounded-sm border border-[#B59449]/45 bg-[#F7F5EF] px-3.5 text-[0.98rem] text-[#1F1D1A] placeholder:text-[#787066] transition-colors focus:border-[#5B1533] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquire-staff"
                    className="mb-1.5 block text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase"
                  >
                    Staff Needed
                  </label>
                  <input
                    id="enquire-staff"
                    name="staffNeeded"
                    type="text"
                    placeholder="e.g., 10 volunteers, 2 bouncers"
                    value={form.staffNeeded}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        staffNeeded: e.target.value,
                      }))
                    }
                    className="min-h-[46px] w-full rounded-sm border border-[#B59449]/45 bg-[#F7F5EF] px-3.5 text-[0.98rem] text-[#1F1D1A] placeholder:text-[#787066] transition-colors focus:border-[#5B1533] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Optional Services Multi-Select */}
              <fieldset>
                <legend className="mb-2 block text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase">
                  Services Needed{' '}
                  <span className="font-normal text-[#665E55] normal-case">
                    (optional)
                  </span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_CHECKLIST.map((service) => {
                    const selected = form.services.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleService(service)}
                        className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 text-left text-[0.83rem] font-medium transition-all duration-150 ${
                          selected
                            ? 'border-[#5B1533] bg-[#5B1533] text-[#F7F5EF]'
                            : 'border-[#B59449]/40 bg-[#F7F5EF] text-[#1F1D1A] hover:border-[#B59449] hover:bg-[#EFE9DA]'
                        }`}
                      >
                        {selected && <Check size={13} aria-hidden="true" />}
                        <span>{service}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Optional Notes */}
              <div>
                <label
                  htmlFor="enquire-notes"
                  className="mb-1.5 block text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase"
                >
                  Additional Details{' '}
                  <span className="font-normal text-[#665E55] normal-case">
                    (optional)
                  </span>
                </label>
                <textarea
                  id="enquire-notes"
                  name="notes"
                  rows={2}
                  placeholder="Share shift timings, specific roles, or custom requirements..."
                  value={form.notes}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  className="w-full rounded-sm border border-[#B59449]/45 bg-[#F7F5EF] px-3.5 py-2.5 text-[0.98rem] text-[#1F1D1A] placeholder:text-[#787066] transition-colors focus:border-[#5B1533] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Message Preview */}
              <div className="rounded-sm border border-[#B59449]/30 bg-[#EFE9DA]/55 p-4">
                <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-[#7A5F21] uppercase">
                  WhatsApp Message Preview
                </p>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-[0.86rem] leading-relaxed text-[#1F1D1A]">
                  {composedMessage}
                </pre>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-[#5B1533] px-6 text-[0.82rem] font-semibold tracking-[0.15em] text-[#F7F5EF] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#430E25] hover:shadow-[0_12px_26px_-14px_rgba(91,21,51,0.75)]"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Send Quote Enquiry on WhatsApp</span>
              </button>

              <div className="flex flex-wrap gap-3">
                <a
                  href={secondaryWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#B59449]/55 bg-[#F7F5EF] px-4 text-[0.76rem] font-semibold tracking-[0.12em] text-[#1F1D1A] uppercase transition-colors hover:border-[#5B1533] hover:bg-[#EFE9DA]"
                >
                  <MessageCircle
                    size={15}
                    aria-hidden="true"
                    className="text-[#7A5F21]"
                  />
                  <span>Alt: {BRAND.secondaryPhoneDisplay}</span>
                </a>
                <a
                  href={mailtoUrl}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#B59449]/55 bg-[#F7F5EF] px-4 text-[0.76rem] font-semibold tracking-[0.12em] text-[#1F1D1A] uppercase transition-colors hover:border-[#5B1533] hover:bg-[#EFE9DA]"
                >
                  <Mail size={15} aria-hidden="true" className="text-[#7A5F21]" />
                  <span>Send via Email</span>
                </a>
              </div>
            </form>
          </div>

          {/* Right: Sticky Official Contact Card */}
          <div className="reveal-block flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5">
            <div className="rounded-sm border border-[#B59449]/35 border-t-[3px] border-t-[#B59449] bg-[#EFE9DA] text-center">
              <div className="border-b border-[#B59449]/25 px-6 py-8">
                <p className="eyebrow">PHONE / WHATSAPP</p>
                <div className="mt-4 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={`tel:+${BRAND.primaryPhoneRaw}`}
                      className="font-display inline-flex min-h-[44px] items-center gap-2 text-[1.4rem] font-bold tracking-[0.03em] text-[#5B1533] tabular-nums transition-colors hover:text-[#430E25]"
                    >
                      <Phone
                        size={16}
                        aria-hidden="true"
                        className="text-[#B59449]"
                      />
                      {BRAND.primaryPhoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          'primaryPhone',
                          BRAND.primaryPhoneDisplay,
                          'Primary phone number',
                        )
                      }
                      aria-label={`Copy primary phone number ${BRAND.primaryPhoneDisplay}`}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-sm border border-[#B59449]/50 bg-[#F7F5EF] px-2.5 text-[0.72rem] font-semibold tracking-[0.1em] text-[#1F1D1A] uppercase transition-colors hover:border-[#5B1533] hover:bg-white"
                    >
                      {copiedKey === 'primaryPhone' ? (
                        <>
                          <Check size={13} aria-hidden="true" className="text-[#5B1533]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={`tel:+${BRAND.secondaryPhoneRaw}`}
                      className="font-display inline-flex min-h-[44px] items-center gap-2 text-[1.35rem] font-bold tracking-[0.03em] text-[#5B1533] tabular-nums transition-colors hover:text-[#430E25]"
                    >
                      <Phone
                        size={15}
                        aria-hidden="true"
                        className="text-[#B59449]"
                      />
                      {BRAND.secondaryPhoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          'secondaryPhone',
                          BRAND.secondaryPhoneDisplay,
                          'Secondary phone number',
                        )
                      }
                      aria-label={`Copy secondary phone number ${BRAND.secondaryPhoneDisplay}`}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-sm border border-[#B59449]/50 bg-[#F7F5EF] px-2.5 text-[0.72rem] font-semibold tracking-[0.1em] text-[#1F1D1A] uppercase transition-colors hover:border-[#5B1533] hover:bg-white"
                    >
                      {copiedKey === 'secondaryPhone' ? (
                        <>
                          <Check size={13} aria-hidden="true" className="text-[#5B1533]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-b border-[#B59449]/25 px-6 py-8">
                <p className="eyebrow">EMAIL</p>
                <div className="mt-3 flex flex-col items-center gap-3">
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-display inline-flex min-h-[44px] items-center gap-2 break-all text-[1.28rem] font-bold text-[#5B1533] transition-colors hover:text-[#430E25] sm:text-[1.4rem]"
                  >
                    <Mail
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-[#B59449]"
                    />
                    <span>{BRAND.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy('email', BRAND.email, 'Email address')
                    }
                    aria-label={`Copy email address ${BRAND.email}`}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#B59449]/50 bg-[#F7F5EF] px-3 text-[0.72rem] font-semibold tracking-[0.1em] text-[#1F1D1A] uppercase transition-colors hover:border-[#5B1533] hover:bg-white"
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check size={13} aria-hidden="true" className="text-[#5B1533]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="px-6 py-8">
                <p className="eyebrow">SERVICE AREA</p>
                <p className="font-display mt-3 inline-flex items-center justify-center gap-2 text-[1.4rem] font-bold text-[#5B1533]">
                  <MapPin
                    size={18}
                    aria-hidden="true"
                    className="text-[#B59449]"
                  />
                  <span>{BRAND.serviceArea}</span>
                </p>
              </div>
            </div>

            <div className="rounded-sm border border-[#B59449]/30 bg-[#FCFBF7] px-6 py-5 text-center">
              <p className="font-editorial text-[1.3rem] font-semibold text-[#5B1533] italic">
                {BRAND.promise}
              </p>
              <p className="mt-1 text-[0.76rem] tracking-[0.16em] text-[#665E55] uppercase">
                No payment required to request a quote
              </p>
            </div>
          </div>
        </div>

        {/* WHY NIDHAS 3 Burgundy Pillars */}
        <div className="reveal-block mt-16">
          <p className="eyebrow mb-5 text-center">WHY NIDHAS</p>
          <div className="grid gap-4 md:grid-cols-3 md:gap-5">
            {ABOUT.whySummary.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-sm border-b-[3px] border-b-[#B59449] bg-[#5B1533] px-6 py-7 text-[#F7F5EF]"
              >
                <h3 className="font-display text-[1.22rem] font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-[#F1E6EC]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

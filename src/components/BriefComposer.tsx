import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BRAND,
  ENQUIRY_EVENT_TYPES,
  EnquiryFormState,
  SERVICE_CHECKLIST,
  buildMailtoUrl,
  buildWhatsAppUrl,
  composeEventBriefMessage,
} from '../data/nidhasContent';

interface BriefComposerProps {
  onOpenPolicy: (path: string) => void;
}

const STEPS = [
  { id: 1, label: 'Event' },
  { id: 2, label: 'Services' },
  { id: 3, label: 'Contact' },
] as const;

export const BriefComposer: React.FC<BriefComposerProps> = ({ onOpenPolicy }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [form, setForm] = useState<EnquiryFormState>({
    eventType: ENQUIRY_EVENT_TYPES[0],
    eventDate: '',
    city: 'Hyderabad',
    staffNeeded: '',
    services: ['Trained Volunteers & Manpower', 'On-Ground Event Support'],
    notes: '',
    name: '',
    phone: '',
    consent: false,
  });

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

  const handleNext = () => {
    setErrorMsg('');
    if (step === 1) setStep(2);
    else if (step === 2) setStep(3);
  };

  const handleBack = () => {
    setErrorMsg('');
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
  };

  const validateStep3 = (): boolean => {
    if (!form.name.trim()) {
      setErrorMsg('Please enter your name so we can address your quote.');
      return false;
    }
    if (!form.phone.trim()) {
      setErrorMsg('Please enter a phone number for follow-up.');
      return false;
    }
    if (!form.consent) {
      setErrorMsg(
        'Please tick the consent checkbox to allow us to respond to your enquiry.',
      );
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleSubmit = (e: React.FormEvent, targetUrl: string) => {
    e.preventDefault();
    if (!validateStep3()) return;
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  const progressPct = (step / 3) * 100;

  return (
    <section
      id="enquire"
      aria-labelledby="enquire-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="reveal-block mx-auto max-w-2xl text-center">
          <p className="eyebrow">GET A QUOTE</p>
          <h2
            id="enquire-heading"
            className="font-display mt-3 text-[clamp(2.1rem,4.6vw,3.2rem)] leading-[1.1] font-bold text-[#5B1533]"
          >
            Share Your Event Brief
          </h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-[#4A443E]">
            Three short steps to send your enquiry straight on WhatsApp or
            email.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* 3-Step Enquiry Form */}
          <div className="reveal-block rounded-sm border border-[#B59449]/40 border-t-[3px] border-t-[#5B1533] bg-[#FCFBF7] p-6 shadow-[0_14px_38px_-24px_rgba(31,29,26,0.2)] sm:p-8 lg:col-span-7">
            {/* Step Progress Header */}
            <div className="border-b border-[#B59449]/25 pb-5">
              <div className="flex items-center justify-between gap-2">
                {STEPS.map((s) => {
                  const isActive = step === s.id;
                  const isDone = step > s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        if (s.id <= step) {
                          setErrorMsg('');
                          setStep(s.id);
                        }
                      }}
                      className={`flex items-center gap-2 text-left text-[0.76rem] font-semibold tracking-[0.14em] uppercase transition-colors ${
                        isActive
                          ? 'text-[#5B1533]'
                          : isDone
                            ? 'cursor-pointer text-[#7A5F21]'
                            : 'text-[#665E55]'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[0.74rem] tabular-nums transition-colors ${
                          isActive
                            ? 'border-[#5B1533] bg-[#5B1533] text-[#F7F5EF]'
                            : isDone
                              ? 'border-[#B59449] bg-[#B59449] text-[#F7F5EF]'
                              : 'border-[#B59449]/45 bg-[#F7F5EF] text-[#4A443E]'
                        }`}
                      >
                        {isDone ? <Check size={13} aria-hidden="true" /> : s.id}
                      </span>
                      <span className="hidden sm:inline">{s.label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#EFE9DA]"
                role="progressbar"
                aria-valuenow={step}
                aria-valuemin={1}
                aria-valuemax={3}
                aria-label={`Step ${step} of 3: ${STEPS[step - 1].label}`}
              >
                <div
                  className="h-full bg-[#5B1533] transition-all duration-300 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="mt-2 text-[0.75rem] font-medium text-[#665E55]">
                Step {step} of 3 — {STEPS[step - 1].label}
              </p>
            </div>

            <form
              onSubmit={(e) => handleSubmit(e, primaryWaUrl)}
              className="mt-6"
              noValidate
            >
              {/* STEP 1: Event Details */}
              {step === 1 && (
                <div className="filter-enter space-y-5">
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
                        placeholder="e.g., 10 volunteers"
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

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-sm bg-[#5B1533] px-7 text-[0.8rem] font-semibold tracking-[0.15em] text-[#F7F5EF] uppercase transition-all hover:bg-[#430E25]"
                    >
                      <span>Next: Services</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Services */}
              {step === 2 && (
                <div className="filter-enter space-y-5">
                  <fieldset>
                    <legend className="mb-3 block text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase">
                      Select Services Needed
                    </legend>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {SERVICE_CHECKLIST.map((service) => {
                        const selected = form.services.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleService(service)}
                            className={`inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2.5 text-left text-[0.88rem] font-medium transition-all duration-150 ${
                              selected
                                ? 'border-[#5B1533] bg-[#5B1533] text-[#F7F5EF]'
                                : 'border-[#B59449]/40 bg-[#F7F5EF] text-[#1F1D1A] hover:border-[#B59449] hover:bg-[#EFE9DA]'
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-xs border ${
                                selected
                                  ? 'border-[#F7F5EF] bg-[#F7F5EF]/15'
                                  : 'border-[#B59449]'
                              }`}
                            >
                              {selected && <Check size={12} aria-hidden="true" />}
                            </span>
                            <span>{service}</span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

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
                      rows={3}
                      placeholder="Shift timings, specific roles, or custom requirements..."
                      value={form.notes}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, notes: e.target.value }))
                      }
                      className="w-full rounded-sm border border-[#B59449]/45 bg-[#F7F5EF] px-3.5 py-2.5 text-[0.98rem] text-[#1F1D1A] placeholder:text-[#787066] transition-colors focus:border-[#5B1533] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-sm border border-[#B59449]/55 bg-[#F7F5EF] px-5 text-[0.78rem] font-semibold tracking-[0.14em] text-[#1F1D1A] uppercase transition-colors hover:border-[#5B1533] hover:bg-[#EFE9DA]"
                    >
                      <ArrowLeft size={16} aria-hidden="true" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-sm bg-[#5B1533] px-7 text-[0.8rem] font-semibold tracking-[0.15em] text-[#F7F5EF] uppercase transition-all hover:bg-[#430E25]"
                    >
                      <span>Next: Contact</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Contact + DPDP Consent */}
              {step === 3 && (
                <div className="filter-enter space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquire-name"
                        className="mb-1.5 block text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase"
                      >
                        Name <span className="text-[#5B1533]">*</span>
                      </label>
                      <input
                        id="enquire-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => {
                          setErrorMsg('');
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                        }}
                        className="min-h-[46px] w-full rounded-sm border border-[#B59449]/45 bg-[#F7F5EF] px-3.5 text-[0.98rem] text-[#1F1D1A] placeholder:text-[#787066] transition-colors focus:border-[#5B1533] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquire-phone"
                        className="mb-1.5 block text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase"
                      >
                        Phone <span className="text-[#5B1533]">*</span>
                      </label>
                      <input
                        id="enquire-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder="+91 ..."
                        value={form.phone}
                        onChange={(e) => {
                          setErrorMsg('');
                          setForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }));
                        }}
                        className="min-h-[46px] w-full rounded-sm border border-[#B59449]/45 bg-[#F7F5EF] px-3.5 text-[0.98rem] text-[#1F1D1A] placeholder:text-[#787066] transition-colors focus:border-[#5B1533] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Required unticked consent checkbox with Privacy Policy link & short notice */}
                  <div className="rounded-sm border border-[#B59449]/35 bg-[#EFE9DA]/55 p-4">
                    <label
                      htmlFor="enquire-consent"
                      className="flex cursor-pointer items-start gap-3 text-[0.9rem] leading-relaxed text-[#1F1D1A]"
                    >
                      <input
                        id="enquire-consent"
                        type="checkbox"
                        required
                        checked={form.consent}
                        onChange={(e) => {
                          setErrorMsg('');
                          setForm((prev) => ({
                            ...prev,
                            consent: e.target.checked,
                          }));
                        }}
                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#5B1533]"
                      />
                      <span>
                        I agree that NIDHAS Events may use these details to
                        respond to my enquiry.{' '}
                        <span className="text-[#4A443E]">
                          We use your information only to reply and prepare a
                          quote; you can withdraw consent anytime. Read our{' '}
                          <a
                            href="/privacy-policy"
                            onClick={(e) => {
                              e.preventDefault();
                              onOpenPolicy('/privacy-policy');
                            }}
                            className="font-semibold text-[#5B1533] underline decoration-[#B59449] underline-offset-2 hover:text-[#430E25]"
                          >
                            Privacy Policy
                          </a>
                          .
                        </span>
                      </span>
                    </label>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-sm border border-[#5B1533]/40 bg-[#5B1533]/8 px-3.5 py-2.5 text-[0.88rem] font-medium text-[#5B1533]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="space-y-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-[#5B1533] px-6 text-[0.82rem] font-semibold tracking-[0.15em] text-[#F7F5EF] uppercase transition-all hover:bg-[#430E25] hover:shadow-[0_12px_26px_-14px_rgba(91,21,51,0.75)]"
                    >
                      <MessageCircle size={17} aria-hidden="true" />
                      <span>
                        WhatsApp {BRAND.primaryContactName} (
                        {BRAND.primaryPhoneDisplay})
                      </span>
                    </button>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={(e) => handleSubmit(e, secondaryWaUrl)}
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#B59449]/60 bg-[#F7F5EF] px-4 text-[0.76rem] font-semibold tracking-[0.12em] text-[#1F1D1A] uppercase transition-colors hover:border-[#5B1533] hover:bg-[#EFE9DA]"
                      >
                        <MessageCircle
                          size={15}
                          aria-hidden="true"
                          className="text-[#7A5F21]"
                        />
                        <span>WhatsApp {BRAND.secondaryContactName}</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleSubmit(e, mailtoUrl)}
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#B59449]/60 bg-[#F7F5EF] px-4 text-[0.76rem] font-semibold tracking-[0.12em] text-[#1F1D1A] uppercase transition-colors hover:border-[#5B1533] hover:bg-[#EFE9DA]"
                      >
                        <Mail
                          size={15}
                          aria-hidden="true"
                          className="text-[#7A5F21]"
                        />
                        <span>Send via Email</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-[0.78rem] font-semibold tracking-[0.12em] text-[#4A443E] uppercase hover:text-[#5B1533]"
                    >
                      <ArrowLeft size={14} aria-hidden="true" />
                      <span>Back to Services</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Direct Contact Card — Tap-to-call & email (no Copy buttons, no repeated slogan) */}
          <div className="reveal-block lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-sm border border-[#B59449]/35 border-t-[3px] border-t-[#B59449] bg-[#EFE9DA] text-center">
              <div className="border-b border-[#B59449]/25 px-6 py-8">
                <p className="eyebrow">PHONE / WHATSAPP</p>
                <div className="mt-4 flex flex-col gap-4">
                  <div>
                    <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#665E55] uppercase">
                      {BRAND.primaryContactName}
                    </p>
                    <a
                      href={`tel:+${BRAND.primaryPhoneRaw}`}
                      className="font-display mt-0.5 inline-flex min-h-[44px] items-center gap-2 text-[1.4rem] font-bold tracking-[0.03em] text-[#5B1533] tabular-nums transition-colors hover:text-[#430E25]"
                    >
                      <Phone
                        size={16}
                        aria-hidden="true"
                        className="text-[#B59449]"
                      />
                      <span>{BRAND.primaryPhoneDisplay}</span>
                    </a>
                  </div>

                  <div>
                    <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#665E55] uppercase">
                      {BRAND.secondaryContactName}
                    </p>
                    <a
                      href={`tel:+${BRAND.secondaryPhoneRaw}`}
                      className="font-display mt-0.5 inline-flex min-h-[44px] items-center gap-2 text-[1.36rem] font-bold tracking-[0.03em] text-[#5B1533] tabular-nums transition-colors hover:text-[#430E25]"
                    >
                      <Phone
                        size={15}
                        aria-hidden="true"
                        className="text-[#B59449]"
                      />
                      <span>{BRAND.secondaryPhoneDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="border-b border-[#B59449]/25 px-6 py-7">
                <p className="eyebrow">EMAIL</p>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-display mt-2 inline-flex min-h-[44px] items-center gap-2 break-all text-[1.25rem] font-bold text-[#5B1533] transition-colors hover:text-[#430E25] sm:text-[1.36rem]"
                >
                  <Mail
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-[#B59449]"
                  />
                  <span>{BRAND.email}</span>
                </a>
              </div>

              <div className="px-6 py-7">
                <p className="eyebrow">SERVICE AREA</p>
                <p className="font-display mt-2 inline-flex items-center justify-center gap-2 text-[1.28rem] font-bold text-[#5B1533]">
                  <MapPin
                    size={17}
                    aria-hidden="true"
                    className="text-[#B59449]"
                  />
                  <span>{BRAND.serviceArea}</span>
                </p>
                <p className="mt-3 text-[0.76rem] tracking-[0.14em] text-[#665E55] uppercase">
                  No payment required to request a quote
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

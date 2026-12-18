import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, MapPin, Phone, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/gymData';

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  message: string;
}

interface ContactErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message = 'Please enter a short message (at least 8 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setForm({ fullName: '', email: '', phone: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="border-b border-neutral-800 bg-[#0B0B0D] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#FACC15]">
            Visit Or Reach Out
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
            CONTACT <span className="text-[#DC2626]">SSS MUSCLE FACTORY</span>
          </h2>
          <p className="mt-3 text-base text-neutral-300 leading-relaxed">
            Drop by the training floor for a facility walkthrough, or send us a message to book
            your orientation session.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Gym Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded border border-neutral-800 bg-[#111114] p-7 sm:p-9">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-white">
                {CONTACT_INFO.gymName}
              </h3>
              <p className="mt-2 text-sm text-neutral-400">
                Strength, conditioning, and personal fitness training center.
              </p>

              <div className="mt-8 divide-y divide-neutral-800">
                <div className="py-5 first:pt-0 flex items-start gap-4">
                  <Phone className="h-5 w-5 text-[#DC2626] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Phone Number
                    </p>
                    <p className="mt-1 text-base font-semibold text-white tabular-nums">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-[#FACC15] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Facility Address
                    </p>
                    <p className="mt-1 text-sm sm:text-base text-neutral-200 leading-relaxed">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="py-5 last:pb-0 flex items-start gap-4">
                  <Clock className="h-5 w-5 text-[#DC2626] mt-0.5 shrink-0" />
                  <div className="w-full">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Opening Hours
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {CONTACT_INFO.hours.map((slot) => (
                        <div
                          key={slot.days}
                          className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
                        >
                          <span className="text-neutral-300">{slot.days}</span>
                          <span className="font-semibold text-white tabular-nums">{slot.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-neutral-800 pt-5 text-xs text-neutral-400">
              Free trial floor walkthroughs available daily during regular gym hours.
            </div>
          </div>

          {/* Right Column: Frontend Contact Form */}
          <div className="lg:col-span-7 rounded border border-neutral-800 bg-[#111114] p-7 sm:p-9">
            {submitted ? (
              <div className="flex h-full min-h-[340px] flex-col items-start justify-center">
                <CheckCircle2 className="h-10 w-10 text-[#FACC15]" />
                <h3 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-wide text-white">
                  Inquiry Received
                </h3>
                <p className="mt-2 max-w-md text-sm sm:text-base text-neutral-300 leading-relaxed">
                  Thank you, <span className="font-semibold text-white">{form.fullName}</span>. Our
                  front desk team at SSS MUSCLE FACTORY will follow up at{' '}
                  <span className="text-[#FACC15]">{form.phone}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-7 px-6 py-3 text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-fullname"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Karthik Subramanian"
                      className="w-full rounded border border-neutral-700 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#F87171]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98405 00000"
                      className="w-full rounded border border-neutral-700 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#F87171]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded border border-neutral-700 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#F87171]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your fitness goals, preferred training slot, or membership questions."
                    className="w-full rounded border border-neutral-700 bg-[#09090B] px-4 py-3 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#F87171]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-3.5 text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                  >
                    <span>Submit</span>
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export function ContactPage() {
  const jsonLd = useMemo(
    () =>
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Contact Us', path: '/contact' },
      ]),
    []
  );

  useSeo({
    title: 'Contact RajClimateBox | RajToolBox Network',
    description:
      'Get in touch with RajClimateBox for feedback, formula corrections, tool suggestions, or data source inquiries.',
    canonicalPath: '/contact',
    jsonLd,
  });

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: 'Tool Feedback or Formula Question',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [validatedPreview, setValidatedPreview] = useState<FormState | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (form.message.trim().length < 15) nextErrors.message = 'Please enter a message of at least 15 characters.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setValidatedPreview({ ...form });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold text-[#15803D] dark:text-[#84CC16]">Contact & Feedback</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#163326] dark:text-[#E8F4ED]">
          Contact RajClimateBox
        </h1>
        <p className="text-base text-[#4F6B5D] dark:text-[#9DB8A9] leading-relaxed">
          Have a suggestion for a new climate calculator, spotted a unit conversion question, or want to share feedback about RajClimateBox? Reach out below.
        </p>
      </header>

      {/* Transparent Demo Notice */}
      <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-700/60 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-sm text-[#163326] dark:text-[#E8F4ED] space-y-1">
          <p className="font-semibold">Frontend Demonstration Form — No Backend Mail Server Connected</p>
          <p className="text-[#4F6B5D] dark:text-[#9DB8A9]">
            This contact form validates your input locally in your browser to demonstrate form UX. Submitting does not transmit an email to a remote server until a mail API endpoint is configured on the host deployment.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034]">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="c-name" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
                Full Name
              </label>
              <input
                id="c-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="c-email" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
                Email Address
              </label>
              <input
                id="c-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="c-topic" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
                Inquiry Topic
              </label>
              <select
                id="c-topic"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full h-11 px-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] focus:outline-none"
              >
                <option>Tool Feedback or Formula Question</option>
                <option>Request a New Climate Tool</option>
                <option>Data Source Attribution Inquiry</option>
                <option>General RajToolBox Network Question</option>
              </select>
            </div>

            <div>
              <label htmlFor="c-msg" className="block text-xs font-semibold text-[#4F6B5D] dark:text-[#9DB8A9] mb-1.5">
                Message
              </label>
              <textarea
                id="c-msg"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Describe your question, feedback, or tool suggestion..."
                className="w-full p-3.5 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#D2E7DC] dark:border-[#214034] text-sm text-[#163326] dark:text-[#E8F4ED] focus:border-[#15803D] focus:outline-none"
              />
              {errors.message && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{errors.message}</p>}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="h-11 px-6 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Validate Demo Message
              </button>
              <button
                type="button"
                onClick={() => {
                  setForm({ name: '', email: '', topic: 'Tool Feedback or Formula Question', message: '' });
                  setErrors({});
                  setValidatedPreview(null);
                }}
                className="h-11 px-4 rounded-xl border border-[#D2E7DC] dark:border-[#214034] text-sm font-medium text-[#4F6B5D] dark:text-[#9DB8A9] cursor-pointer"
              >
                Clear Form
              </button>
            </div>
          </form>

          {validatedPreview && (
            <div
              role="status"
              className="mt-6 p-4 rounded-xl bg-[#F3FAF6] dark:bg-[#0B1712] border border-[#15803D]/40 dark:border-[#84CC16]/40 space-y-2"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[#15803D] dark:text-[#84CC16]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Form Validated Locally (Demo Mode — Not Sent)</span>
              </div>
              <p className="text-xs text-[#4F6B5D] dark:text-[#9DB8A9]">
                Because no backend email service is attached in this static client build, no message was transmitted. In production on rajclimatebox.online, connect this handler to a server-side mail endpoint.
              </p>
            </div>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#12261E] border border-[#D2E7DC] dark:border-[#214034] space-y-4">
            <h2 className="text-base font-bold text-[#163326] dark:text-[#E8F4ED]">Platform Details</h2>
            <div className="space-y-3 text-sm text-[#4F6B5D] dark:text-[#9DB8A9]">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#15803D] dark:text-[#84CC16] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#163326] dark:text-[#E8F4ED]">Website</p>
                  <p className="font-data text-xs">https://rajclimatebox.online</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#15803D] dark:text-[#84CC16] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#163326] dark:text-[#E8F4ED]">Origin</p>
                  <p className="text-xs">Founded and owned by Raj Singh Sengar · Part of RajToolBox Network</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

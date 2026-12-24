import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Globe2,
  Mail,
  Send,
  UserCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildBreadcrumbJsonLd, useSeo } from '../hooks/useSeo';
import { CONTACT_EMAIL, PARENT_NETWORK } from '../data/network';

interface FormState {
  name: string;
  email: string;
  subject: string;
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
    description: `Contact RajClimateBox at ${CONTACT_EMAIL} for feedback, formula corrections, tool suggestions, data source inquiries, or RajToolBox Network questions.`,
    canonicalPath: '/contact',
    jsonLd,
  });

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: 'Tool Feedback or Formula Question',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [readyDraft, setReadyDraft] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject line.';
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = 'Please enter a message of at least 15 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setReadyDraft(null);
      return;
    }
    setReadyDraft({ ...form });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = useMemo(() => {
    const draft = readyDraft ?? form;
    const subject = encodeURIComponent(`[RajClimateBox] ${draft.subject || 'Inquiry'}`);
    const body = encodeURIComponent(
      `Name: ${draft.name}\nEmail: ${draft.email}\n\n${draft.message}`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }, [form, readyDraft]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#00E5FF]">
          Contact &amp; Feedback
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
          Contact RajClimateBox
        </h1>
        <p className="text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
          Have a suggestion for a new climate calculator, spotted a unit conversion question, or want to reach the RajToolBox Network? Write directly to{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-[#2563EB] dark:text-[#00E5FF] hover:underline"
          >
            {CONTACT_EMAIL}
          </a>{' '}
          or prepare your message below.
        </p>
      </header>

      {/* Transparent Client-Side Notice */}
      <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-500/40 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-sm text-[#0F172A] dark:text-[#F1F5F9] space-y-1">
          <p className="font-bold">Direct Email Draft Form (No Server-Side Mail Backend)</p>
          <p className="text-[#475569] dark:text-[#CBD5E1]">
            This static build validates your message locally in your browser without transmitting it through a mail server. After validating, click the prepared email button to open your default email client addressed to <strong>{CONTACT_EMAIL}</strong>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 shadow-lg">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="c-name" className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
                Full Name
              </label>
              <input
                id="c-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-sm text-[#0F172A] dark:text-white focus:border-[#2563EB] dark:focus:border-[#00E5FF] focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="c-email" className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
                Email Address
              </label>
              <input
                id="c-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-sm text-[#0F172A] dark:text-white focus:border-[#2563EB] dark:focus:border-[#00E5FF] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="c-subject" className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
                Subject
              </label>
              <select
                id="c-subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full h-11 px-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-sm text-[#0F172A] dark:text-white focus:border-[#2563EB] dark:focus:border-[#00E5FF] focus:outline-none"
              >
                <option>Tool Feedback or Formula Question</option>
                <option>Request a New Climate Tool</option>
                <option>Educational Guide Suggestion</option>
                <option>Data Source Attribution Inquiry</option>
                <option>General RajToolBox Network Question</option>
              </select>
              {errors.subject && <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="c-msg" className="block text-xs font-bold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
                Message
              </label>
              <textarea
                id="c-msg"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Describe your question, feedback, or tool suggestion..."
                className="w-full p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#080E3B] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-sm text-[#0F172A] dark:text-white focus:border-[#2563EB] dark:focus:border-[#00E5FF] focus:outline-none"
              />
              {errors.message && <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">{errors.message}</p>}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] hover:brightness-110 text-white text-sm font-bold transition shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Validate &amp; Prepare Email</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setForm({
                    name: '',
                    email: '',
                    subject: 'Tool Feedback or Formula Question',
                    message: '',
                  });
                  setErrors({});
                  setReadyDraft(null);
                }}
                className="h-11 px-4 rounded-full border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-sm font-semibold text-[#475569] dark:text-[#CBD5E1] hover:border-[#2563EB] dark:hover:border-[#00E5FF] cursor-pointer"
              >
                Clear Form
              </button>
            </div>
          </form>

          {readyDraft && (
            <div
              role="status"
              className="mt-6 p-5 rounded-2xl bg-[#EEF2FF] dark:bg-[#080E3B] border border-[#2563EB]/35 dark:border-[#00E5FF]/40 space-y-3"
            >
              <div className="flex items-center gap-2 text-sm font-bold text-[#2563EB] dark:text-[#00E5FF]">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Message Validated Locally — Ready to Open in Your Email App</span>
              </div>
              <p className="text-xs text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                No email has been sent automatically because this app has no server-side mail backend configured. Click below to open your email client with your validated draft pre-filled.
              </p>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold transition"
              >
                <Mail className="w-4 h-4" />
                <span>Open Draft to {CONTACT_EMAIL}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-3xl bg-white/92 dark:bg-[#101B5C]/78 border border-[#CBD5E1] dark:border-[#38BDF8]/25 shadow-lg space-y-5">
            <h2 className="font-display text-lg font-extrabold text-[#0F172A] dark:text-white">
              Official Contact Details
            </h2>

            <div className="space-y-4 text-sm text-[#475569] dark:text-[#CBD5E1]">
              <div className="p-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#080E3B]/70 border border-[#CBD5E1]/70 dark:border-[#38BDF8]/20 space-y-2.5">
                <div className="flex items-center gap-2 text-[#2563EB] dark:text-[#00E5FF] font-bold text-xs uppercase tracking-wider">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Direct Email</span>
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="block font-semibold text-[#0F172A] dark:text-white break-all hover:text-[#2563EB] dark:hover:text-[#00E5FF]"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#101B5C] border border-[#CBD5E1] dark:border-[#38BDF8]/30 text-xs font-bold text-[#0F172A] dark:text-white hover:border-[#2563EB] dark:hover:border-[#00E5FF] cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
                </button>
              </div>

              <div className="flex items-start gap-3">
                <Globe2 className="w-4 h-4 text-[#2563EB] dark:text-[#00E5FF] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#0F172A] dark:text-white">Official Domain</p>
                  <p className="font-data text-xs">https://www.rajclimatebox.online/</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <UserCheck className="w-4 h-4 text-[#2563EB] dark:text-[#00E5FF] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[#0F172A] dark:text-white">Founder &amp; Parent Network</p>
                  <p className="text-xs leading-relaxed">
                    Founded by Raj Singh Sengar (B.Sc. Physics) · Part of{' '}
                    <a
                      href={PARENT_NETWORK.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#2563EB] dark:text-[#00E5FF] hover:underline"
                    >
                      {PARENT_NETWORK.name}
                    </a>
                  </p>
                  <Link
                    to="/about-founder"
                    className="inline-block mt-1 text-xs font-bold text-[#2563EB] dark:text-[#FACC15] hover:underline"
                  >
                    View Founder Profile →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

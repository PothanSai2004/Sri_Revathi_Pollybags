'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageCircle, CheckCircle2, Loader2, AlertCircle, Info } from 'lucide-react';
import { contact, whatsappUrl } from '@/lib/site';
import { LIMITS, SUBJECTS, validateContact, type FieldErrors } from '@/lib/contact-schema';

type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent' }
  | { kind: 'logged' } // dev only: delivery not configured
  | { kind: 'error'; message: string };

const empty = { name: '', email: '', phone: '', subject: '', message: '', company: '' };

const inputClass = (invalid: boolean) =>
  `w-full px-4 py-3 rounded-xl border outline-none transition-all text-sm bg-neutral-50 focus:bg-white focus:ring-2 ${
    invalid
      ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
      : 'border-neutral-200 focus:border-primary-500 focus:ring-primary-500/20'
  }`;

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const wa = whatsappUrl('Hi, I would like to inquire about your packaging solutions.');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status.kind !== 'idle' && status.kind !== 'submitting') setStatus({ kind: 'idle' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clientErrors = validateContact(form as Parameters<typeof validateContact>[0]);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      const first = Object.keys(clientErrors)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus({ kind: 'submitting' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data: { ok: boolean; delivered?: boolean; error?: string; fieldErrors?: FieldErrors } = await res
        .json()
        .catch(() => ({ ok: false }));

      if (res.ok && data.ok) {
        setForm(empty);
        setErrors({});
        setStatus({ kind: data.delivered === false ? 'logged' : 'sent' });
        return;
      }
      if (data.fieldErrors) setErrors(data.fieldErrors);
      setStatus({ kind: 'error', message: data.error ?? 'Something went wrong. Please try again.' });
    } catch {
      setStatus({ kind: 'error', message: 'Could not reach the server. Please check your connection and try again.' });
    }
  };

  const fieldError = (field: keyof FieldErrors) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="mt-1.5 text-xs text-red-600">
        {errors[field]}
      </p>
    ) : null;

  const describedBy = (field: keyof FieldErrors) => (errors[field] ? `contact-${field}-error` : undefined);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot — hidden from people, tempting for bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="contact-company">Company (leave blank)</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" value={form.company} onChange={handleChange} />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-700 mb-1.5">
            Full Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
            className={inputClass(Boolean(errors.name))}
            placeholder="Your name"
          />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-neutral-700 mb-1.5">
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            className={inputClass(Boolean(errors.email))}
            placeholder="your@email.com"
          />
          {fieldError('email')}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-neutral-700 mb-1.5">
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={LIMITS.phone}
            value={form.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy('phone')}
            className={inputClass(Boolean(errors.phone))}
            placeholder="+91 XXXXX XXXXX"
          />
          {fieldError('phone')}
        </div>
        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-neutral-700 mb-1.5">
            Subject *
          </label>
          <select
            id="contact-subject"
            name="subject"
            required
            value={form.subject}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={describedBy('subject')}
            className={inputClass(Boolean(errors.subject))}
          >
            <option value="">Select subject</option>
            {Object.entries(SUBJECTS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {fieldError('subject')}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-neutral-700 mb-1.5">
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={LIMITS.message}
          value={form.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
          className={`${inputClass(Boolean(errors.message))} resize-none`}
          placeholder="Tell us about your requirements: bag type, size, quantity, printing..."
        />
        {fieldError('message')}
      </div>

      <div className="flex flex-wrap gap-4">
        <button
          type="submit"
          disabled={status.kind === 'submitting'}
          className="magnetic-btn inline-flex items-center gap-2 px-8 py-3.5 bg-primary-900 hover:bg-primary-800 text-white font-semibold rounded-full transition-all duration-300 shadow-lg shadow-primary-900/20 disabled:opacity-50"
        >
          {status.kind === 'submitting' ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" aria-hidden="true" />
              Send Message
            </>
          )}
        </button>

        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold rounded-full transition-all duration-300 shadow-lg shadow-[#25D366]/20"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            WhatsApp Us
          </a>
        )}
      </div>

      <div aria-live="polite" role="status">
        {status.kind === 'sent' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            Thank you! Your message has been sent. We&apos;ll get back to you within 24 hours.
          </motion.div>
        )}
        {status.kind === 'logged' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-2 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm"
          >
            <Info className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            Dev mode: the form works, but email delivery isn&apos;t configured, so the message was printed in the
            server terminal instead of being emailed. Set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL
            in .env.local to send real emails.
          </motion.div>
        )}
        {status.kind === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-2 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {status.message}
              {(wa || contact.phone || contact.email) && (
                <>
                  {' '}You can also reach us directly
                  {contact.phone && (
                    <>
                      {' '}by phone at <a className="underline" href={`tel:${contact.phone}`}>{contact.phone}</a>
                    </>
                  )}
                  {contact.email && (
                    <>
                      {' '}or email <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>
                    </>
                  )}
                  {wa && <> or on WhatsApp</>}.
                </>
              )}
            </span>
          </motion.div>
        )}
      </div>
    </form>
  );
}

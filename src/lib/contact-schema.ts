/** Shared validation for the contact form (used by the browser form and the API route). */

export const SUBJECTS = {
  quote: 'Request a Quote',
  bulk: 'Bulk Order Inquiry',
  custom: 'Custom Packaging',
  general: 'General Inquiry',
  partnership: 'Business Partnership',
} as const;

export type SubjectKey = keyof typeof SUBJECTS;

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  subject: SubjectKey | '';
  message: string;
  /** Honeypot: real users never fill this hidden field. */
  company?: string;
}

export const LIMITS = { name: 100, email: 254, phone: 20, message: 5000 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+0-9()\-\s]{7,20}$/;

export type FieldErrors = Partial<Record<'name' | 'email' | 'phone' | 'subject' | 'message', string>>;

export function validateContact(input: Partial<ContactPayload>): FieldErrors {
  const errors: FieldErrors = {};
  const name = (input.name ?? '').trim();
  const email = (input.email ?? '').trim();
  const phone = (input.phone ?? '').trim();
  const message = (input.message ?? '').trim();

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length > LIMITS.name) errors.name = `Name must be under ${LIMITS.name} characters.`;

  if (!email) errors.email = 'Please enter your email address.';
  else if (email.length > LIMITS.email || !EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';

  if (phone && !PHONE_RE.test(phone)) errors.phone = 'Please enter a valid phone number.';

  if (!input.subject || !(input.subject in SUBJECTS)) errors.subject = 'Please choose a subject.';

  if (!message) errors.message = 'Please tell us about your requirements.';
  else if (message.length < 10) errors.message = 'Please add a little more detail (at least 10 characters).';
  else if (message.length > LIMITS.message) errors.message = `Message must be under ${LIMITS.message} characters.`;

  return errors;
}

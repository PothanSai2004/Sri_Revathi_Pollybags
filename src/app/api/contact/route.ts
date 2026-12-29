import { NextResponse } from 'next/server';
import { SUBJECTS, validateContact, type ContactPayload, type SubjectKey } from '@/lib/contact-schema';

/**
 * Contact form endpoint.
 *
 * Delivery uses Resend's HTTP API (https://resend.com) — no extra npm package needed.
 * Set RESEND_API_KEY as a server-only secret (.env.local locally, a Worker secret on Cloudflare).
 * Optional overrides:
 *   CONTACT_TO_EMAIL    defaults to the owner's address below
 *   CONTACT_FROM_EMAIL  a sender on a domain verified in Resend; needed to deliver to other addresses
 *
 * If not configured:
 *   - development: the message is logged to the server console and the UI says so.
 *   - production:  503, and the UI tells the visitor to call instead.
 * The visitor is never told a message was sent when it wasn't.
 */

export const runtime = 'nodejs';

// Where enquiries are delivered. Kept on the server so it is never shown on the site.
const DEFAULT_EMAIL = 'pothansaithummala@gmail.com';

// Basic in-memory rate limit: 5 submissions per IP per 10 minutes.
// (Per server instance; use a shared store such as Upstash/Redis if you run several instances.)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot filled → silently accept (don't tell bots they were caught).
  if (body.company) return NextResponse.json({ ok: true, delivered: true });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many messages in a short time. Please try again in a few minutes.' },
      { status: 429 },
    );
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: 'Please fix the highlighted fields.', fieldErrors: errors }, { status: 422 });
  }

  const data = {
    name: body.name!.trim(),
    email: body.email!.trim(),
    phone: (body.phone ?? '').trim(),
    subject: SUBJECTS[body.subject as SubjectKey],
    message: body.message!.trim(),
  };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || DEFAULT_EMAIL;
  // Resend's test sender: delivers only to the address that owns the Resend account.
  const from = process.env.CONTACT_FROM_EMAIL || 'Sri Revathi Website <onboarding@resend.dev>';

  if (!apiKey) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[contact] Email delivery not configured — message logged only:\n', data);
      return NextResponse.json({ ok: true, delivered: false });
    }
    console.error('[contact] RESEND_API_KEY not set; message not delivered.');
    return NextResponse.json(
      { ok: false, error: 'Our contact form is temporarily unavailable.' },
      { status: 503 },
    );
  }

  const html = `
    <h2>New website enquiry: ${escapeHtml(data.subject)}</h2>
    <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(data.phone || '—')}</p>
    <p><strong>Message:</strong></p>
    <p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: to.split(',').map((s) => s.trim()),
        reply_to: data.email,
        subject: `Website enquiry: ${data.subject} — ${data.name}`,
        html,
        text: `Subject: ${data.subject}\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || '-'}\n\n${data.message}`,
      }),
    });
    if (!res.ok) {
      console.error('[contact] Resend error', res.status, await res.text());
      return NextResponse.json({ ok: false, error: 'We could not send your message right now.' }, { status: 502 });
    }
  } catch (err) {
    console.error('[contact] Network error sending email', err);
    return NextResponse.json({ ok: false, error: 'We could not send your message right now.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true, delivered: true });
}

import { NextResponse } from 'next/server';
import { SUBJECTS, validateContact, type ContactPayload, type SubjectKey } from '@/lib/contact-schema';

/**
 * Contact form endpoint.
 *
 * Delivery uses Resend's HTTP API (https://resend.com) — no extra npm package needed.
 * Configure in .env.local (server-only, NOT NEXT_PUBLIC):
 *   RESEND_API_KEY=re_...
 *   CONTACT_TO_EMAIL=owner@yourdomain.com
 *   CONTACT_FROM_EMAIL="Website <website@yourdomain.com>"   (a sender on a domain verified in Resend)
 *
 * If not configured:
 *   - development: the message is logged to the server console and the UI says so.
 *   - production:  503, and the UI tells the visitor to use phone/WhatsApp/email instead.
 * The visitor is never told a message was sent when it wasn't.
 */

export const runtime = 'nodejs';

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
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[contact] Email delivery not configured — message logged only:\n', data);
      return NextResponse.json({ ok: true, delivered: false });
    }
    console.error('[contact] RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL not set; message not delivered.');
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

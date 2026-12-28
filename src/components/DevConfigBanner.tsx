import { contactConfigured } from '@/lib/site';

/**
 * Shown only in development when no contact details are configured,
 * so a missing .env.local is obvious instead of silently hiding phone/email.
 */
export default function DevConfigBanner() {
  if (process.env.NODE_ENV === 'production' || contactConfigured) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[90] bg-amber-400 text-amber-950 text-xs sm:text-sm text-center px-4 py-2 font-medium">
      Dev notice: contact details aren&apos;t configured, so phone, email and WhatsApp are hidden.
      Copy <code className="font-mono">.env.local.example</code> to <code className="font-mono">.env.local</code> and fill in real values.
    </div>
  );
}

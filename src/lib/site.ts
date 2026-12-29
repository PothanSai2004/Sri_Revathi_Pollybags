/**
 * Single source of truth for business details shown across the site.
 *
 * Contact and social values come from NEXT_PUBLIC_* environment variables
 * (see .env.local.example). Phone and email have the owner's real details as
 * defaults; anything else that is not configured is hidden.
 */

const clean = (v: string | undefined) => {
  const t = v?.trim();
  return t ? t : undefined;
};

export const SITE_URL = clean(process.env.NEXT_PUBLIC_SITE_URL) ?? 'https://srirevathipollybags.com';

export const site = {
  name: 'Sri Revathi Pollybags',
  parent: 'Sri Revathi Enterprises',
  tagline: 'Quality Packaging Solutions',
  founder: 'T. Muninagaraju',
  foundingYear: 2020,
  city: 'Chittoor',
  region: 'Andhra Pradesh',
  postalCode: '517002',
  areaServed: ['Andhra Pradesh', 'Tamil Nadu', 'Karnataka'],
  businessHours: { weekdays: 'Monday - Saturday', hours: '9:00 AM - 6:00 PM', closed: 'Sunday' },
} as const;

/** Owner's public contact details. The environment variables override them if set. */
const DEFAULT_PHONES = ['+91 94933 70318', '+91 79893 57546'];
export const DEFAULT_EMAIL = 'pothansaithummala@gmail.com';

const envPhone = clean(process.env.NEXT_PUBLIC_PHONE);
const phones = envPhone ? [envPhone] : DEFAULT_PHONES;

export const contact = {
  phones,
  whatsapp: clean(process.env.NEXT_PUBLIC_WHATSAPP),
  email: clean(process.env.NEXT_PUBLIC_EMAIL) ?? DEFAULT_EMAIL,
  address: clean(process.env.NEXT_PUBLIC_ADDRESS),
  mapsEmbedUrl: clean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL),
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^+0-9]/g, '')}`;

export const mailtoHref = (subject: string, body: string) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Where the "Get a Quote" buttons land. */
export const QUOTE_HREF = '/contact#reach-us';

export const social = {
  facebook: clean(process.env.NEXT_PUBLIC_FACEBOOK_URL),
  instagram: clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  twitter: clean(process.env.NEXT_PUBLIC_TWITTER_URL),
};

/** Address to display: the configured one, or the city/region we know for certain. */
export const displayAddress =
  contact.address ?? `${site.city}, ${site.region}, India - ${site.postalCode}`;

/** Google Maps embed: the configured URL, or a keyless search embed for the address. */
export const mapsEmbedUrl =
  contact.mapsEmbedUrl ??
  `https://www.google.com/maps?q=${encodeURIComponent(displayAddress)}&output=embed`;

export function whatsappUrl(message: string) {
  if (!contact.whatsapp) return undefined;
  const digits = contact.whatsapp.replace(/[^0-9]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Headline figures. TODO(owner): confirm each number is accurate before launch.
 */
export const stats = {
  dailyCapacity: 10000,
  statesServed: 3,
  businessClients: 100,
};

export const yearsInBusiness = new Date().getFullYear() - site.foundingYear;

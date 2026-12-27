/**
 * Single source of truth for business details shown across the site.
 *
 * Contact and social values come from NEXT_PUBLIC_* environment variables
 * (see .env.local.example). There are deliberately NO fake fallbacks: if a
 * value is not configured, the UI hides that item instead of showing a
 * placeholder number or link.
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

export const contact = {
  phone: clean(process.env.NEXT_PUBLIC_PHONE),
  whatsapp: clean(process.env.NEXT_PUBLIC_WHATSAPP),
  email: clean(process.env.NEXT_PUBLIC_EMAIL),
  address: clean(process.env.NEXT_PUBLIC_ADDRESS),
  mapsEmbedUrl: clean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL),
};

export const social = {
  facebook: clean(process.env.NEXT_PUBLIC_FACEBOOK_URL),
  instagram: clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  twitter: clean(process.env.NEXT_PUBLIC_TWITTER_URL),
};

/** True when no contact detail at all is configured (used for a dev-only warning). */
export const contactConfigured = Boolean(contact.phone || contact.email || contact.whatsapp);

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

/**
 * Set to false once the AI-generated placeholder photos in /public/images
 * have been replaced with real photographs. While true, gallery images are
 * labelled "Illustrative image" so visitors aren't misled.
 */
export const USING_PLACEHOLDER_IMAGES = true;

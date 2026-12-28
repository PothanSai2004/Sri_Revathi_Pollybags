export interface Testimonial {
  name: string;
  company: string;
  quote: string;
}

/**
 * Real client testimonials only — add them here once you have the client's
 * permission to publish their name and words. The Testimonials section on
 * the home page stays hidden while this list is empty.
 *
 * Example:
 * { name: 'Full Name', company: 'Company Name', quote: 'What they said…' },
 */
export const testimonials: Testimonial[] = [];

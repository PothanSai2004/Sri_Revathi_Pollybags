import type { Metadata } from 'next';
import { Mail, CheckCircle2 } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import { contact, displayAddress, mailtoHref, mapsEmbedUrl, site, telHref } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact Sri Revathi Pollybags for custom packaging solutions, bulk orders, and business inquiries. Located in Chittoor, Andhra Pradesh.',
  keywords: ['contact PP bags manufacturer', 'packaging supplier Chittoor', 'PP bags bulk order inquiry'],
};

const quoteChecklist = [
  'Bag type (rice, cement, fertilizer, laminated, shopping...)',
  'Size and weight capacity',
  'Quantity needed',
  'Printing: number of colours and your logo',
  'Delivery location and date',
];

export default function ContactPage() {
  const quoteMail = mailtoHref(
    'Quote request',
    'Hello,\n\nI would like a quote.\n\nBag type:\nSize / capacity:\nQuantity:\nPrinting:\nDelivery location and date:\n\nName:\nPhone:\n',
  );

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Get in touch with our team for custom packaging solutions, bulk orders, or any inquiries."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="py-14 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* ===== DIRECT CONTACT + QUOTE GUIDE ===== */}
          <div id="reach-us" className="scroll-mt-24 grid lg:grid-cols-2 gap-6 mb-16 md:mb-20">
            <div className="rounded-2xl bg-gradient-to-br from-primary-900 to-primary-950 p-6 md:p-10 text-white">
              <h2 className="text-2xl md:text-3xl font-bold font-heading mb-6">Talk to us directly</h2>
              <dl className="space-y-5">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/60 mb-1">Call</dt>
                  {contact.phones.map((phone) => (
                    <dd key={phone}>
                      <a href={telHref(phone)} className="inline-block py-1 text-lg font-semibold hover:text-secondary-400">
                        {phone}
                      </a>
                    </dd>
                  ))}
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/60 mb-1">Email</dt>
                  <dd>
                    <a href={`mailto:${contact.email}`} className="break-all py-1 text-base md:text-lg font-semibold hover:text-secondary-400">
                      {contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/60 mb-1">Visit</dt>
                  <dd>
                    <a href="#map" className="hover:text-secondary-400">{displayAddress}</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-white/60 mb-1">Business hours</dt>
                  <dd>
                    {site.businessHours.weekdays}, {site.businessHours.hours} ({site.businessHours.closed} closed)
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-6 md:p-10">
              <h2 className="text-2xl md:text-3xl font-bold font-heading text-neutral-900 mb-3">Get a quick quote</h2>
              <p className="text-neutral-600 mb-6">Tell us these details so we can price your order:</p>
              <ul className="space-y-3 mb-8">
                {quoteChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-neutral-700">
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-secondary-500" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={quoteMail}
                className="mt-auto inline-flex w-full sm:w-auto sm:self-start items-center justify-center gap-2 rounded-full bg-secondary-500 px-8 py-3.5 font-semibold text-white hover:bg-secondary-600"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
                Email us your requirements
              </a>
            </div>
          </div>

          {/* ===== CONTACT FORM + MAP ===== */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <ScrollReveal direction="right">
              <div>
                <span className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-secondary-500 mb-3">
                  Get in Touch
                </span>
                <h2 className="text-3xl md:text-4xl font-bold font-heading text-neutral-900 mb-4 leading-tight">
                  Send Us a Message
                </h2>
                <p className="text-neutral-600 mb-8">
                  Fill out the form below and our team will get back to you within 24 hours.
                </p>

                <ContactForm />
              </div>
            </ScrollReveal>

            {/* Map */}
            <ScrollReveal direction="left">
              <div>
                <span className="inline-block text-sm font-semibold uppercase tracking-[0.2em] text-secondary-500 mb-3">
                  Location
                </span>
                <h2 className="text-3xl md:text-4xl font-bold font-heading text-neutral-900 mb-4 leading-tight">
                  Find Us Here
                </h2>
                <p className="text-neutral-600 mb-8">
                  Visit our manufacturing facility in Chittoor, Andhra Pradesh.
                </p>

                <div id="map" className="scroll-mt-24 rounded-2xl overflow-hidden shadow-lg border border-neutral-100 h-[400px]">
                  <iframe
                    src={mapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Sri Revathi Pollybags Location"
                  />
                </div>

              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import { ArrowDown, ArrowUpRight, Layers, MapPin, Package, Palette, Phone, Ruler, Truck } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import { contact, displayAddress, mapsEmbedUrl, site, telHref, DIRECTIONS_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact Sri Revathi Pollybags for custom packaging solutions, bulk orders, and business inquiries. Located in Chittoor, Andhra Pradesh.',
  keywords: ['contact PP bags manufacturer', 'packaging supplier Chittoor', 'PP bags bulk order inquiry'],
};

const quoteChecklist = [
  { icon: Package, label: 'Bag type', hint: 'Rice, cement, fertilizer...' },
  { icon: Ruler, label: 'Size', hint: 'Dimensions and weight' },
  { icon: Layers, label: 'Quantity', hint: 'How many bags' },
  { icon: Palette, label: 'Printing', hint: 'Colours and your logo' },
  { icon: Truck, label: 'Delivery', hint: 'Where and by when' },
];

const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function ContactPage() {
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
            {/* Call card */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-900 via-primary-900 to-primary-950 p-6 md:p-10 text-white shadow-2xl shadow-primary-900/25">
              <div
                className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '26px 26px' }}
              />
              <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-secondary-500/30 blur-3xl animate-float" />
              <div className="relative flex h-full flex-col">
                <h2 className="text-2xl md:text-3xl font-bold font-heading mb-2">Talk to us directly</h2>
                <p className="text-white/70 mb-6">One tap and you are speaking to our team.</p>

                <div className="space-y-3">
                  {contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={telHref(phone)}
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 transition-all hover:translate-x-1 hover:bg-white/20"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary-500 shadow-lg shadow-secondary-500/40">
                        <Phone className="h-5 w-5 group-hover:rotate-12 transition-transform" aria-hidden="true" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-lg md:text-xl font-bold font-heading whitespace-nowrap">{phone}</span>
                        <span className="block text-xs text-white/60">Tap to call</span>
                      </span>
                      <ArrowUpRight className="hidden sm:block h-5 w-5 text-white/40 group-hover:text-white" aria-hidden="true" />
                    </a>
                  ))}
                </div>

                <div className="mt-8">
                  <p className="mb-3 text-sm text-white/70">
                    Open {site.businessHours.hours}
                  </p>
                  <ul className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold">
                    {week.map((day) => (
                      <li
                        key={day}
                        className={`rounded-lg py-2 ${day === 'Sun' ? 'bg-white/5 text-white/40 line-through' : 'bg-white text-primary-900'}`}
                      >
                        {day}
                        {day === 'Sun' && <span className="sr-only"> closed</span>}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 lg:mt-auto flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 transition-colors hover:bg-white/20"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-primary-900">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-bold font-heading">Visit our factory</span>
                    <span className="block text-xs text-white/60">{displayAddress}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-white/40 group-hover:text-white" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quote card */}
            <div className="flex flex-col rounded-3xl border border-secondary-200 bg-gradient-to-br from-secondary-50 via-white to-primary-50 p-6 md:p-10">
              <h2 className="text-2xl md:text-3xl font-bold font-heading text-neutral-900 mb-2">
                Get a <span className="gradient-text">quick quote</span>
              </h2>
              <p className="text-neutral-600 mb-6">Keep these five things handy and we can price your order.</p>
              <ul className="grid grid-cols-2 gap-3 mb-8">
                {quoteChecklist.map((item, i) => (
                  <li
                    key={item.label}
                    className={`card-hover rounded-2xl border border-neutral-100 bg-white p-4 shadow-sm ${i === 4 ? 'col-span-2' : ''}`}
                  >
                    <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-secondary-400 to-secondary-500 text-white">
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="block font-heading font-bold text-neutral-900">{item.label}</span>
                    <span className="block text-xs text-neutral-500">{item.hint}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#enquiry"
                className="magnetic-btn mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-secondary-500 px-8 py-4 font-semibold text-white shadow-lg shadow-secondary-500/30 hover:bg-secondary-600"
              >
                Send your requirements
                <ArrowDown className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* ===== CONTACT FORM + MAP ===== */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <ScrollReveal direction="right">
              <div id="enquiry" className="scroll-mt-24">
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

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm text-neutral-600">{displayAddress}</p>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-800"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Get directions
                  </a>
                </div>

              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import { contact, displayAddress, mapsEmbedUrl, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact Sri Revathi Pollybags for custom packaging solutions, bulk orders, and business inquiries. Located in Chittoor, Andhra Pradesh.',
  keywords: ['contact PP bags manufacturer', 'packaging supplier Chittoor', 'PP bags bulk order inquiry'],
};

export default function ContactPage() {
  const hoursText = `Mon - Sat: ${site.businessHours.hours}`;
  const contactInfo = [
    contact.phone && {
      icon: Phone,
      title: 'Phone',
      value: contact.phone,
      href: `tel:${contact.phone}`,
      color: 'from-blue-500 to-blue-600',
    },
    contact.email && {
      icon: Mail,
      title: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: MapPin,
      title: 'Address',
      value: displayAddress,
      href: '#map',
      color: 'from-emerald-500 to-emerald-600',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: hoursText,
      href: undefined,
      color: 'from-orange-500 to-orange-600',
    },
  ].filter(Boolean) as { icon: typeof Phone; title: string; value: string; href?: string; color: string }[];

  const cols = contactInfo.length === 4 ? 'lg:grid-cols-4' : contactInfo.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2';

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Get in touch with our team for custom packaging solutions, bulk orders, or any inquiries."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      {/* ===== CONTACT INFO CARDS ===== */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid sm:grid-cols-2 ${cols} gap-6 mb-20`}>
            {contactInfo.map((info, i) => (
              <ScrollReveal key={info.title} delay={i * 0.1}>
                {(() => {
                  const inner = (
                    <>
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                        <info.icon className="w-7 h-7 text-white" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-bold font-heading text-neutral-900 mb-2">{info.title}</h3>
                      <p className="text-sm text-neutral-600 break-words">{info.value}</p>
                    </>
                  );
                  const cls = 'group block bg-white rounded-2xl p-8 border border-neutral-100 text-center h-full';
                  return info.href ? (
                    <a href={info.href} className={`card-hover ${cls}`}>{inner}</a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  );
                })()}
              </ScrollReveal>
            ))}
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

                <div className="mt-6 bg-neutral-50 rounded-xl p-6 border border-neutral-100">
                  <h3 className="font-bold font-heading text-neutral-900 mb-3">Business Hours</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-neutral-600">
                      <span>{site.businessHours.weekdays}</span>
                      <span className="font-medium text-neutral-900">{site.businessHours.hours}</span>
                    </div>
                    <div className="flex justify-between text-neutral-600">
                      <span>{site.businessHours.closed}</span>
                      <span className="font-medium text-red-500">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 px-4 pt-28 pb-20">
      <div className="text-center max-w-xl">
        <p className="text-secondary-400 font-semibold uppercase tracking-[0.2em] text-sm mb-3">Error 404</p>
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">Page not found</h1>
        <p className="text-white/70 mb-10">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-secondary-500 hover:bg-secondary-600 text-white font-semibold rounded-full transition-all"
          >
            Back to Home
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full border border-white/20 transition-all"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { QUOTE_HREF } from '@/lib/site';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Manufacturing', href: '/manufacturing' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const drawerRef = useRef<HTMLDivElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  const closeMenu = useCallback(() => {
    setMobileOpen(false);
    openButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    // The page can already be scrolled on load (a #section link or a refresh).
    const frame = requestAnimationFrame(handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Mobile drawer: move focus in, close on Escape, keep Tab inside the drawer.
  useEffect(() => {
    if (!mobileOpen) return;
    const drawer = drawerRef.current;
    const focusable = () =>
      Array.from(drawer?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    focusable()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen, closeMenu]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white shadow-lg shadow-primary-900/5 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
              <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-primary-900 to-secondary-500 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <span className="text-white font-bold text-xs md:text-sm font-heading">SRPB</span>
              </div>
              <div className="hidden min-[360px]:block">
                <div className={`font-heading font-bold text-sm sm:text-base md:text-lg leading-tight whitespace-nowrap transition-colors duration-300 ${
                  scrolled ? 'text-primary-900' : 'text-white'
                }`}>
                  Sri Revathi
                </div>
                <div className={`text-xs md:text-sm font-medium transition-colors duration-300 ${
                  scrolled ? 'text-secondary-500' : 'text-secondary-400'
                }`}>
                  Pollybags
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 group ${
                    scrolled
                      ? isActive(link.href)
                        ? 'text-primary-900 bg-primary-50'
                        : 'text-neutral-700 hover:text-primary-900 hover:bg-primary-50'
                      : isActive(link.href)
                        ? 'text-white bg-white/10'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-secondary-500 transition-all duration-300 rounded-full ${
                      isActive(link.href) ? 'w-6' : 'w-0 group-hover:w-6'
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-1 sm:gap-3">
              <Link
                href={QUOTE_HREF}
                className={`inline-flex items-center gap-2 whitespace-nowrap px-3 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm font-semibold rounded-full transition-all duration-300 ${
                  scrolled
                    ? 'bg-primary-900 text-white hover:bg-primary-800 shadow-lg shadow-primary-900/20'
                    : 'bg-white text-primary-900 hover:bg-white/90 shadow-lg shadow-black/10'
                }`}
              >
                Get a Quote
                <ChevronRight className="hidden sm:block w-4 h-4" />
              </Link>
              <button
                ref={openButtonRef}
                onClick={() => setMobileOpen(true)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                className={`lg:hidden p-2 rounded-lg transition-colors ${
                  scrolled ? 'text-primary-900 hover:bg-primary-50' : 'text-white hover:bg-white/10'
                }`}
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              onClick={closeMenu}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              ref={drawerRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed top-0 right-0 bottom-0 z-[70] w-[300px] max-w-[85vw] bg-white shadow-2xl"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-900 to-secondary-500 flex items-center justify-center">
                      <span className="text-white font-bold text-xs font-heading">SRPB</span>
                    </div>
                    <div>
                      <div className="font-heading font-bold text-primary-900">Sri Revathi</div>
                      <div className="text-xs text-secondary-500 font-medium">Pollybags</div>
                    </div>
                  </div>
                  <button
                    onClick={closeMenu}
                    className="p-2 rounded-lg hover:bg-neutral-100 transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5 text-neutral-600" />
                  </button>
                </div>

                <div className="space-y-1">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive(link.href) ? 'page' : undefined}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all font-medium ${
                          isActive(link.href)
                            ? 'text-primary-900 bg-primary-50'
                            : 'text-neutral-700 hover:text-primary-900 hover:bg-primary-50'
                        }`}
                      >
                        {link.label}
                        <ChevronRight className="w-4 h-4 text-neutral-400" />
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.3 }}
                  className="mt-8"
                >
                  <Link
                    href={QUOTE_HREF}
                    onClick={() => setMobileOpen(false)}
                    className="block w-full text-center px-6 py-3 bg-gradient-to-r from-primary-900 to-primary-800 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
                  >
                    Get a Quote
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

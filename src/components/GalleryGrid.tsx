'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { USING_PLACEHOLDER_IMAGES } from '@/lib/site';

const categories = ['All', 'Factory', 'Products', 'Process', 'Team'] as const;
type Category = (typeof categories)[number];

interface GalleryItem {
  src: string;
  alt: string;
  category: Exclude<Category, 'All'>;
}

const galleryItems: GalleryItem[] = [
  { src: '/images/hero-factory.webp', alt: 'Manufacturing facility overview', category: 'Factory' },
  { src: '/images/products-showcase.webp', alt: 'PP woven bags product range', category: 'Products' },
  { src: '/images/manufacturing-process.webp', alt: 'Cutting and printing process', category: 'Process' },
  { src: '/images/women-empowerment.webp', alt: 'Our skilled workforce', category: 'Team' },
  { src: '/images/gallery-factory.webp', alt: 'Factory production floor', category: 'Factory' },
  { src: '/images/sustainability.webp', alt: 'Eco-friendly packaging', category: 'Products' },
  { src: '/images/about-company.webp', alt: 'Company facility exterior', category: 'Factory' },
];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const filteredItems =
    activeCategory === 'All' ? galleryItems : galleryItems.filter((item) => item.category === activeCategory);
  const count = filteredItems.length;

  const openLightbox = (index: number, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setLightbox(index);
  };

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    triggerRef.current?.focus();
  }, []);

  const navigate = useCallback(
    (direction: 'prev' | 'next') => {
      setLightbox((current) => {
        if (current === null) return current;
        return direction === 'prev' ? (current - 1 + count) % count : (current + 1) % count;
      });
    },
    [count],
  );

  // Keyboard support + scroll lock while the lightbox is open.
  useEffect(() => {
    if (lightbox === null) return;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') navigate('prev');
      else if (e.key === 'ArrowRight') navigate('next');
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightbox, closeLightbox, navigate]);

  const current = lightbox !== null ? filteredItems[lightbox] : null;

  return (
    <>
      {/* Category Tabs */}
      <ScrollReveal className="flex flex-wrap justify-center gap-3 mb-12">
        <div role="group" aria-label="Filter gallery by category" className="contents">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-primary-900 text-white shadow-lg shadow-primary-900/20'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </ScrollReveal>

      {USING_PLACEHOLDER_IMAGES && (
        <p className="text-center text-xs text-neutral-500 -mt-8 mb-10">
          Images shown are illustrative. Real photographs of our facility are coming soon.
        </p>
      )}

      {/* Grid */}
      <motion.div layout className="masonry-grid">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, i) => (
            <motion.div
              key={item.src}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="relative overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={(e) => openLightbox(i, e.currentTarget)}
                aria-label={`View larger: ${item.alt}`}
                className="group block w-full text-left cursor-zoom-in"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={1024}
                  height={1024}
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  quality={80}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {USING_PLACEHOLDER_IMAGES && (
                  <span className="absolute top-3 left-3 px-2 py-1 rounded-md bg-black/50 text-white/90 text-[10px] uppercase tracking-wider">
                    Illustrative
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-sm font-medium">{item.alt}</p>
                    <span className="text-white/60 text-xs uppercase tracking-wider">{item.category}</span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ZoomIn className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {current && lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox-overlay"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`Image ${lightbox + 1} of ${count}: ${current.alt}`}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close image viewer"
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); navigate('prev'); }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
                >
                  <ChevronLeft className="w-6 h-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); navigate('next'); }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
                >
                  <ChevronRight className="w-6 h-6" aria-hidden="true" />
                </button>
              </>
            )}

            <motion.div
              key={lightbox}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl max-h-[85vh] mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={1024}
                height={1024}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                quality={80}
                sizes="100vw"
              />
              <div className="text-center mt-4">
                <p className="text-white text-sm">{current.alt}</p>
                <p className="text-white/50 text-xs mt-1">
                  {lightbox + 1} / {count}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

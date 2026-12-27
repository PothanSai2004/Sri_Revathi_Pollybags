import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import GalleryGrid from '@/components/GalleryGrid';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Browse photos of our manufacturing facility, products, team, and production process at Sri Revathi Pollybags.',
  keywords: ['PP bags factory photos', 'packaging manufacturing gallery', 'bag production images'],
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="A visual journey through our manufacturing facility, products, and the people who make it all possible."
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Visual Showcase"
            title="Our World in Pictures"
            description="Explore our factory, products, manufacturing process, and the talented team behind Sri Revathi Pollybags."
          />
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}

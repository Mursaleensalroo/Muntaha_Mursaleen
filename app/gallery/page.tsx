import Link from 'next/link';
import { albums, featuredPhotos, siteConfig } from '@/lib/config';
import Photo from '@/components/Photo';
import PhotoGrid from '@/components/PhotoGrid';

export const metadata = {
  title: `Gallery — ${siteConfig.partnerOne} & ${siteConfig.partnerTwo}`,
};

export default function GalleryPage() {
  return (
    <div className="pt-32 pb-24">
      {/* Page header */}
      <header className="text-center px-6 mb-20">
        <p className="text-xs tracking-[0.4em] uppercase text-gold mb-8 reveal-in">
          ✦  A Visual Library  ✦
        </p>
        <h1 className="font-display text-6xl sm:text-7xl md:text-8xl font-light italic text-ink reveal-up" style={{ animationDelay: '200ms' }}>
          The Gallery
        </h1>
        <div className="mt-10 flex items-center justify-center gap-6 reveal-up" style={{ animationDelay: '400ms' }}>
          <span className="h-px w-16 bg-gold/40" />
          <p className="font-serif italic text-muted text-lg">moments, kept</p>
          <span className="h-px w-16 bg-gold/40" />
        </div>
      </header>

      {/* Featured */}
      <section className="px-6 mb-32">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-baseline justify-between mb-10 pb-6 border-b border-sand/60">
            <h2 className="font-display text-3xl sm:text-4xl italic font-light text-ink">Featured</h2>
            <p className="font-serif italic text-muted text-sm sm:text-base">a selection of favorites</p>
          </div>
          <PhotoGrid photos={featuredPhotos} variant="editorial" />
        </div>
      </section>

      {/* Albums */}
      <section className="px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-baseline justify-between mb-10 pb-6 border-b border-sand/60">
            <h2 className="font-display text-3xl sm:text-4xl italic font-light text-ink">Albums</h2>
            <p className="font-serif italic text-muted text-sm sm:text-base">grouped by chapter</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8 sm:gap-12">
            {albums.map((album) => (
              <Link
                key={album.slug}
                href={`/album/${album.slug}`}
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden photo-frame lift mb-5">
                  <div className="relative w-full h-full overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-105">
                      <Photo src={album.cover} alt={album.title} fill sizes="(max-width: 768px) 100vw, 50vw" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-700" />
                    <div className="absolute bottom-6 left-6 right-6 text-cream">
                      <p className="text-[10px] tracking-widest uppercase opacity-80 mb-2">{album.date}</p>
                      <h3 className="font-display text-2xl sm:text-3xl italic font-light leading-tight">{album.title}</h3>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between px-1">
                  <p className="font-serif italic text-muted text-sm">{album.description}</p>
                  <span className="text-gold transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { albums, siteConfig } from '@/lib/config';
import PhotoGrid from '@/components/PhotoGrid';

export function generateStaticParams() {
  return albums.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const album = albums.find((a) => a.slug === params.slug);
  return {
    title: album ? `${album.title} — ${siteConfig.partnerOne} & ${siteConfig.partnerTwo}` : 'Album',
  };
}

export default function AlbumPage({ params }: { params: { slug: string } }) {
  const album = albums.find((a) => a.slug === params.slug);
  if (!album) notFound();

  return (
    <div className="pt-32 pb-24">
      {/* Header */}
      <header className="text-center px-6 mb-20 max-w-3xl mx-auto">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-muted hover:text-ink transition-colors mb-10"
        >
          <span>←</span>
          <span>Back to gallery</span>
        </Link>
        <p className="text-xs tracking-[0.4em] uppercase text-gold mb-6 reveal-in">
          {album.date}
        </p>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-light italic text-ink reveal-up" style={{ animationDelay: '200ms' }}>
          {album.title}
        </h1>
        <div className="mt-8 flex items-center justify-center gap-6 reveal-up" style={{ animationDelay: '400ms' }}>
          <span className="h-px w-12 bg-gold/40" />
          <p className="font-serif italic text-muted text-base sm:text-lg">{album.description}</p>
          <span className="h-px w-12 bg-gold/40" />
        </div>
      </header>

      {/* Photos */}
      <div className="max-w-6xl mx-auto px-6">
        <PhotoGrid photos={album.photos} variant="masonry" />
      </div>

      {/* Other albums */}
      <div className="max-w-6xl mx-auto px-6 mt-32 pt-16 border-t border-sand/60">
        <p className="text-xs tracking-widest uppercase text-muted text-center mb-8">More albums</p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
          {albums
            .filter((a) => a.slug !== album.slug)
            .map((a) => (
              <Link
                key={a.slug}
                href={`/album/${a.slug}`}
                className="font-display italic text-2xl sm:text-3xl text-muted hover:text-gold transition-colors"
              >
                {a.title}
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}

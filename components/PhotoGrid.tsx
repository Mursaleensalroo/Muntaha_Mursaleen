'use client';

import { useState } from 'react';
import Photo from './Photo';
import Lightbox from './Lightbox';
import type { Photo as PhotoType } from '@/lib/config';

type Props = {
  photos: PhotoType[];
  variant?: 'masonry' | 'editorial';
};

export default function PhotoGrid({ photos, variant = 'masonry' }: Props) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (variant === 'editorial') {
    // Featured editorial layout with varied sizing
    return (
      <>
        <div className="grid grid-cols-12 gap-3 sm:gap-5">
          {photos.map((p, i) => {
            const span = getEditorialSpan(p.shape || 'square', i);
            return (
              <button
                key={i}
                onClick={() => setLightbox(i)}
                className={`${span} relative overflow-hidden photo-frame lift group`}
                aria-label={`View ${p.alt}`}
              >
                <div className="relative w-full h-full">
                  <Photo src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 50vw, 33vw" />
                  {p.caption && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <p className="font-serif italic text-cream text-sm">{p.caption}</p>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
        {lightbox !== null && (
          <Lightbox
            photos={photos}
            initialIndex={lightbox}
            onClose={() => setLightbox(null)}
          />
        )}
      </>
    );
  }

  // Masonry album layout
  return (
    <>
      <div className="columns-2 md:columns-3 gap-3 sm:gap-5 [&>*]:mb-3 sm:[&>*]:mb-5 [&>*]:break-inside-avoid">
        {photos.map((p, i) => {
          const aspect = p.shape === 'tall' ? 'aspect-[3/4]' : p.shape === 'wide' ? 'aspect-[4/3]' : 'aspect-square';
          return (
            <button
              key={i}
              onClick={() => setLightbox(i)}
              className={`block w-full ${aspect} relative overflow-hidden photo-frame lift group`}
              aria-label={`View ${p.alt}`}
            >
              <div className="relative w-full h-full">
                <Photo src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 50vw, 33vw" />
                {p.caption && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <p className="font-serif italic text-cream text-sm">{p.caption}</p>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
      {lightbox !== null && (
        <Lightbox
          photos={photos}
          initialIndex={lightbox}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}

// Pattern for editorial grid: varies size across the 12-col grid
function getEditorialSpan(shape: 'tall' | 'wide' | 'square', i: number): string {
  // Create a magazine-like layout
  const patterns = [
    'col-span-7 row-span-2 aspect-[4/3]',
    'col-span-5 aspect-[3/4]',
    'col-span-5 row-span-1 aspect-square',
    'col-span-4 aspect-square',
    'col-span-8 aspect-[16/9]',
  ];
  return patterns[i % patterns.length];
}

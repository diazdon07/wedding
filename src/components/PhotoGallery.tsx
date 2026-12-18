import { useState, useEffect } from 'react';
import { GalleryPhoto } from '../types/wedding';
import { Heart, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
  onLikePhoto: (id: string) => void;
}

export function PhotoGallery({ photos, onLikePhoto }: PhotoGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = activeCategory === 'all'
    ? photos
    : photos.filter((p) => p.category === activeCategory);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev !== null && prev < filteredPhotos.length - 1 ? prev + 1 : 0));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredPhotos.length - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const currentLightboxPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white border-t border-rose-100 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-script text-2xl md:text-3xl text-rose-800 mb-2">
            Capturing the Moments
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-slate-900 tracking-tight mb-4">
            Our Photo Gallery
          </h2>
          <div className="w-12 h-px bg-rose-300 mx-auto mb-4" />
          <p className="text-sm md:text-base text-slate-600 font-light">
            A visual anthology of our memories leading up to the aisle.
          </p>
        </div>

        <div className="flex items-center justify-center mb-10">
          {/* Category Tabs (Buttons) */}
          <div className="flex items-center gap-1.5 p-1 bg-white rounded-lg border border-rose-100 shadow-2xs overflow-x-auto max-w-full">
            {[
              { id: 'all', label: 'All Photos' },
              { id: 'engagement', label: 'Engagement' },
              { id: 'ceremony', label: 'Ceremony' },
              { id: 'reception', label: 'Reception' },
              { id: 'moments', label: 'Moments' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                aria-pressed={activeCategory === tab.id}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                  activeCategory === tab.id
                    ? 'bg-rose-900 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-rose-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative bg-white rounded-xl overflow-hidden border border-rose-100/80 shadow-2xs hover:shadow-md transition-all duration-300"
            >
              {/* Image Container with Fallback */}
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View ${photo.title}`}
                className="aspect-[3/3] w-full overflow-hidden cursor-pointer relative bg-rose-50 block"
              >
                <img
                  src={photo.url}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 object-[0_30%]"
                />

                {/* Subtle Hover Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white text-xs font-medium tracking-wide">
                    View full size
                  </span>
                </div>

                {photo.isGuestUpload && (
                  <span className="absolute top-2.5 left-2.5 bg-rose-900/85 backdrop-blur-xs text-white text-[10px] tracking-wider uppercase font-semibold px-2 py-0.5 rounded-sm">
                    Guest Memory
                  </span>
                )}
              </button>

              {/* Photo Caption & Like Button */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h4 className="text-sm font-serif font-medium text-slate-900 truncate">
                    {photo.title}
                  </h4>
                  {photo.date && (
                    <p className="text-xs text-slate-400 font-light truncate mt-0.5">
                      {photo.date}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onLikePhoto(photo.id)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-rose-600 transition-colors p-1.5 rounded-md hover:bg-rose-50 shrink-0"
                  aria-label={`Like ${photo.title}`}
                >
                  <Heart
                    className={`w-4 h-4 transition-transform active:scale-125 ${
                      photo.likes > 0 ? 'text-rose-600 fill-rose-600' : 'text-slate-400'
                    }`}
                  />
                  <span className="font-mono text-xs">{photo.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl border border-rose-100">
            <ImageIcon className="w-8 h-8 text-rose-300 mx-auto mb-2" />
            <p className="text-sm text-slate-600 font-medium">No photos found in this category.</p>
            <button
              onClick={() => setActiveCategory('all')}
              className="mt-3 text-xs text-rose-700 underline font-semibold"
            >
              View all photos
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && currentLightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
            aria-label="Close photo view"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev button */}
          <button
            type="button"
            onClick={() =>
              setLightboxIndex((prev) =>
                prev !== null && prev > 0 ? prev - 1 : filteredPhotos.length - 1
              )
            }
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next button */}
          <button
            type="button"
            onClick={() =>
              setLightboxIndex((prev) =>
                prev !== null && prev < filteredPhotos.length - 1 ? prev + 1 : 0
              )
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Content Container */}
          <div className="max-w-4xl max-h-[90vh] flex flex-col items-center">
            <div className="relative max-h-[75vh] overflow-hidden rounded-lg">
              <img
                src={currentLightboxPhoto.url}
                alt={currentLightboxPhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
              />
            </div>

            {/* Bottom info bar */}
            <div className="mt-4 text-center text-white max-w-lg px-2">
              <h3 className="text-xl font-serif">{currentLightboxPhoto.title}</h3>
              <div className="mt-1 flex flex-col items-center gap-1.5 text-xs text-slate-300 md:flex-row md:justify-center md:gap-3">
                <span>{currentLightboxPhoto.date || 'Carmel Valley, California'}</span>
                <span aria-hidden="true" className="hidden md:inline">·</span>
                <div className="flex items-center justify-center gap-3">
                  <span>Photo {lightboxIndex + 1} of {filteredPhotos.length}</span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => onLikePhoto(currentLightboxPhoto.id)}
                    className="inline-flex items-center gap-1 text-rose-300 hover:text-rose-200"
                  >
                    <Heart className="w-3.5 h-3.5 fill-rose-300" />
                    <span>{currentLightboxPhoto.likes} Likes</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

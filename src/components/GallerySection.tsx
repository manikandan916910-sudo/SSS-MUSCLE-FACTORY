import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/gymData';
import { SafeImage } from './SafeImage';

const CATEGORIES = [
  'All',
  'Gym Interior',
  'Workout Equipment',
  'Weight Training',
  'Cardio Section',
  'Fitness Activities',
] as const;

type GalleryCategory = (typeof CATEGORIES)[number];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredItems.findIndex((item) => item.id === lightboxItem.id);
        if (idx !== -1) {
          setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredItems.findIndex((item) => item.id === lightboxItem.id);
        if (idx !== -1) {
          setLightboxItem(filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem, filteredItems]);

  const stepLightbox = (direction: 1 | -1) => {
    if (!lightboxItem || filteredItems.length === 0) return;
    const idx = filteredItems.findIndex((item) => item.id === lightboxItem.id);
    const nextIdx = (idx + direction + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  return (
    <section id="gallery" className="border-b border-neutral-800 bg-[#080809] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#FACC15]">
              Inside The Facility
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
              FACILITY <span className="text-[#DC2626]">GALLERY</span>
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter gallery by facility zone"
            className="flex flex-wrap items-center gap-1.5 rounded border border-neutral-800 bg-[#101013] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                    isActive
                      ? 'bg-[#DC2626] text-white'
                      : 'text-neutral-400 hover:text-white hover:bg-[#19191E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className={`group relative overflow-hidden rounded border border-neutral-800 bg-[#111114] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15] ${
                item.spanWide && selectedCategory === 'All' ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative w-full overflow-hidden ${
                  item.spanWide && selectedCategory === 'All'
                    ? 'aspect-[16/9] sm:aspect-[2/1] lg:h-[320px] lg:aspect-auto'
                    : 'aspect-[4/3] lg:h-[320px] lg:aspect-auto'
                }`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className={`h-full w-full object-cover ${
                    item.imagePosition || 'object-center'
                  } transition-transform duration-300 group-hover:scale-[1.04]`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080809]/95 via-[#080809]/35 to-transparent"
                />

                <span className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded border border-neutral-700/80 bg-[#080809]/75 text-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FACC15]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-300 line-clamp-2">{item.caption}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded border border-neutral-800 bg-[#0D0D10]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-800 px-5 py-3.5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#FACC15]">
                  {lightboxItem.category}
                </p>
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close gallery preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-neutral-800 bg-[#151519] text-neutral-300 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-black">
              <SafeImage
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className={`h-full w-full object-contain ${
                  lightboxItem.imagePosition || 'object-center'
                }`}
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded border border-neutral-700 bg-[#080809]/85 text-white hover:border-[#FACC15] hover:text-[#FACC15] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded border border-neutral-700 bg-[#080809]/85 text-white hover:border-[#FACC15] hover:text-[#FACC15] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-neutral-800 px-5 py-4">
              <p className="text-sm text-neutral-300">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

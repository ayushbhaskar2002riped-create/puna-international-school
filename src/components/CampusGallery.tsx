import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/schoolData';
import { ResilientImage } from './ResilientImage';

interface CampusGalleryProps {
  onSelectPhoto: (item: GalleryItem) => void;
}

export function CampusGallery({ onSelectPhoto }: CampusGalleryProps) {
  const featuredItems = GALLERY_ITEMS.slice(0, 4);

  return (
    <section id="campus" className="bg-[#FAF7F4] py-20 lg:py-28 border-b border-[#ECE4DC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#C2410C] mb-3">
            Campus Life & Moments
          </p>
          <h2
            className="font-display font-semibold tracking-tight text-[#1F1712] leading-[1.12] mb-4"
            style={{
              fontSize: 'clamp(1.85rem, 3vw, 2.75rem)',
              textWrap: 'balance',
            }}
          >
            Inside Shree Swaminarayan Gurukul, Zundal
          </h2>
          <p className="text-base text-[#5C4D42] leading-relaxed">
            Real glimpses of our school campus, morning assemblies, saffron-flag sports
            parades, and Gurukul cultural gatherings.
          </p>
        </div>

        {/* Asymmetric bento grid for the 4 authentic campus photos */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {featuredItems.map((item, idx) => {
            const colSpan =
              idx === 0
                ? 'md:col-span-7'
                : idx === 1
                ? 'md:col-span-5'
                : idx === 2
                ? 'md:col-span-5'
                : 'md:col-span-7';
            const heightClass = 'h-72 sm:h-80 lg:h-[340px]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPhoto(item)}
                className={`${colSpan} group relative rounded-2xl overflow-hidden border border-[#ECE4DC] bg-white text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2`}
              >
                <div className={`w-full ${heightClass} overflow-hidden bg-[#FFF7F0]`}>
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className={`w-full h-full object-cover ${
                      item.objectPosition || 'object-center'
                    } transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs font-medium text-[#FFEDD5] mb-1">
                      {item.category}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-semibold leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#C2410C]">
                    <Maximize2 className="w-4 h-4 text-white" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

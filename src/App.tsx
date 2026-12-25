import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutGurukul } from './components/AboutGurukul';
import { AcademicsSection } from './components/AcademicsSection';
import { ResultsSection } from './components/ResultsSection';
import { CampusGallery } from './components/CampusGallery';
import { AdmissionsSection } from './components/AdmissionsSection';
import { Footer } from './components/Footer';
import { GALLERY_ITEMS, type GalleryItem } from './data/schoolData';

interface LightboxState {
  src: string;
  title: string;
  description: string;
  galleryIndex: number | null;
}

export default function App() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openGalleryPhoto = (item: GalleryItem) => {
    const idx = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
    setLightbox({
      src: item.src,
      title: item.title,
      description: item.description,
      galleryIndex: idx >= 0 ? idx : null,
    });
  };

  const openSingleImage = (src: string, title: string, description: string) => {
    const idx = GALLERY_ITEMS.findIndex((g) => g.src === src);
    setLightbox({
      src,
      title,
      description,
      galleryIndex: idx >= 0 ? idx : null,
    });
  };

  const stepGallery = (direction: -1 | 1) => {
    setLightbox((current) => {
      if (!current || current.galleryIndex === null) return current;
      const nextIndex =
        (current.galleryIndex + direction + GALLERY_ITEMS.length) %
        GALLERY_ITEMS.length;
      const nextItem = GALLERY_ITEMS[nextIndex];
      return {
        src: nextItem.src,
        title: nextItem.title,
        description: nextItem.description,
        galleryIndex: nextIndex,
      };
    });
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightbox(null);
      } else if (event.key === 'ArrowRight') {
        stepGallery(1);
      } else if (event.key === 'ArrowLeft') {
        stepGallery(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F1712]">
      <Header />
      <main className="flex-1">
        <Hero />
        <AboutGurukul />
        <AcademicsSection />
        <ResultsSection onOpenImage={openSingleImage} />
        <CampusGallery onSelectPhoto={openGalleryPhoto} />
        <AdmissionsSection />
      </main>
      <Footer />

      {/* Accessible Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#ECE4DC]">
              <h3 className="font-display text-lg font-semibold text-[#1F1712] truncate">
                {lightbox.title}
              </h3>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close image viewer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#5C4D42] hover:bg-[#FAF7F4] hover:text-[#1F1712] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#1F1712] flex items-center justify-center max-h-[65vh] overflow-hidden">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[65vh] object-contain"
              />

              {lightbox.galleryIndex !== null && (
                <>
                  <button
                    type="button"
                    onClick={() => stepGallery(-1)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#1F1712] hover:bg-[#C2410C] hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepGallery(1)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#1F1712] hover:bg-[#C2410C] hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-white border-t border-[#ECE4DC] flex items-center justify-between gap-4">
              <p className="text-sm text-[#5C4D42]">{lightbox.description}</p>
              {lightbox.galleryIndex !== null && (
                <span className="text-xs font-medium text-[#5C4D42] tabular-nums shrink-0">
                  {lightbox.galleryIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { AboutPhoto } from "@/data/portfolio";

interface LightboxProps {
  photos: AboutPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

export function Lightbox({
  photos,
  activeIndex,
  onClose,
  onChange,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        onChange((activeIndex - 1 + photos.length) % photos.length);
      } else if (event.key === "ArrowRight") {
        onChange((activeIndex + 1) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, photos.length, onClose, onChange]);

  if (activeIndex === null) return null;

  const photo = photos[activeIndex];
  const prevIndex = (activeIndex - 1 + photos.length) % photos.length;
  const nextIndex = (activeIndex + 1) % photos.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl w-full flex flex-col items-center"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização"
          className="absolute -top-12 right-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#12161d] shadow-2xl">
          <img
            src={photo.src}
            alt={photo.alt}
            className="w-full max-h-[75vh] object-contain mx-auto"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChange(prevIndex)}
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChange(nextIndex)}
                aria-label="Próxima foto"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/15 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="mt-3 flex items-center gap-3 text-xs text-white/85">
          {photos.length > 1 && (
            <span className="px-2.5 py-1 rounded-full bg-white/15 font-medium">
              {activeIndex + 1} / {photos.length}
            </span>
          )}
          <span>{photo.caption}</span>
        </div>
      </div>
    </div>
  );
}

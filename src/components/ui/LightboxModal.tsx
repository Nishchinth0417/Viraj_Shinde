"use client";

import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, ExternalLink } from "lucide-react";

export interface LightboxSlide {
  src: string;
  title: string;
  subtitle?: string;
  description?: string;
  sourceUrl?: string;
  sourceLabel?: string;
}

interface LightboxModalProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function LightboxModal({
  slides,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && slides.length > 1) {
        onNavigate((activeIndex + 1) % slides.length);
      }
      if (e.key === "ArrowLeft" && slides.length > 1) {
        onNavigate((activeIndex - 1 + slides.length) % slides.length);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, slides.length, onClose, onNavigate]);

  if (activeIndex === null || !slides[activeIndex]) return null;
  const current = slides[activeIndex];

  const goPrev = () => onNavigate((activeIndex - 1 + slides.length) % slides.length);
  const goNext = () => onNavigate((activeIndex + 1) % slides.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoomed || slides.length <= 1) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (zoomed || slides.length <= 1 || touchStartX.current === null || touchStartY.current === null) {
      return;
    }
    const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    const dy = (e.changedTouches[0]?.clientY ?? 0) - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09182B]/90 p-2 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 border-b border-stone-200 bg-[#FDFBF7] px-3.5 py-2.5 sm:px-6 sm:py-3">
          <div className="min-w-0">
            <p className="truncate font-semibold text-[#0F2744] text-sm sm:text-base">
              {current.title}
            </p>
            {current.subtitle && (
              <p className="truncate font-devanagari text-xs text-slate-600">
                {current.subtitle}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {slides.length > 1 && (
              <span className="hidden rounded-full bg-stone-200/80 px-2.5 py-1 text-xs font-semibold text-[#0F2744] sm:inline-block">
                {activeIndex + 1} / {slides.length}
              </span>
            )}
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-stone-300 bg-white p-2 text-[#0F2744] transition hover:bg-stone-100"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close viewer"
              className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg bg-[#0F2744] p-2 text-white transition hover:bg-[#1a3c66]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Image viewport with touch swipe */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex min-h-[42dvh] flex-1 items-center justify-center overflow-auto overscroll-contain bg-stone-950/95"
        >
          <img
            src={current.src}
            alt={current.title}
            onClick={() => setZoomed((z) => !z)}
            className={`transition-transform duration-200 ${
              zoomed
                ? "min-w-[140%] sm:min-w-[900px] max-w-none w-auto cursor-zoom-out p-3 sm:p-4"
                : "max-h-[60dvh] sm:max-h-[68vh] max-w-full cursor-zoom-in object-contain p-2.5 sm:p-5"
            }`}
          />

          {/* Desktop/Tablet Side Arrows */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0F2744] shadow-lg transition hover:bg-amber-400"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0F2744] shadow-lg transition hover:bg-amber-400"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Mobile Bottom Swipe / Prev-Next Controls */}
        {slides.length > 1 && (
          <div className="flex items-center justify-between border-t border-stone-200 bg-stone-100 px-3 py-2 sm:hidden">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-[#0F2744]"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </button>
            <span className="text-xs font-bold text-[#0F2744]">
              {activeIndex + 1} / {slides.length} · Swipe
            </span>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-[#0F2744]"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Bottom description */}
        {(current.description || current.sourceUrl) && (
          <div className="flex max-h-[24dvh] flex-col gap-2.5 overflow-y-auto border-t border-stone-200 bg-[#FDFBF7] px-3.5 py-3 text-xs text-slate-700 sm:max-h-none sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-sm">
            {current.description && <p className="flex-1 leading-relaxed">{current.description}</p>}
            {current.sourceUrl && (
              <a
                href={current.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] w-full shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#0F2744] px-3.5 py-2 text-xs font-bold text-amber-300 transition hover:bg-[#1a3c66] sm:w-auto"
              >
                {current.sourceLabel ?? "Read Original Source"}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

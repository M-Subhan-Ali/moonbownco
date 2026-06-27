"use client";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { cn } from "@/lib/utils";

export function ProductImageGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const list = images.length ? images : [""];
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const go = (dir: number) =>
    setActive((i) => (i + dir + list.length) % list.length);

  // Keyboard controls while the lightbox is open
  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoomed, list.length]);

  return (
    <div className="flex flex-col gap-3">
      {/* Main image — click to zoom */}
      <button
        type="button"
        onClick={() => setZoomed(true)}
        className="group relative aspect-[4/5] w-full overflow-hidden bg-bg cursor-zoom-in animate-fade-up"
        aria-label="View larger image"
      >
        <ImageWithFallback
          src={list[active] ?? ""}
          alt={alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 transition-opacity group-hover:opacity-100">
          <ZoomIn size={16} />
        </span>
      </button>

      {/* Thumbnails */}
      {list.length > 1 && (
        <div className="flex gap-3 overflow-x-auto no-scrollbar">
          {list.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                "relative h-20 w-16 shrink-0 overflow-hidden bg-bg border transition-colors",
                i === active ? "border-secondary" : "border-transparent"
              )}
              aria-label={`View image ${i + 1}`}
            >
              <ImageWithFallback
                src={img}
                alt={`${alt} ${i + 1}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {zoomed && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 animate-fade-in"
          onClick={() => setZoomed(false)}
        >
          <button
            className="absolute top-5 right-5 text-white/80 hover:text-white"
            onClick={() => setZoomed(false)}
            aria-label="Close"
          >
            <X size={28} />
          </button>

          {list.length > 1 && (
            <>
              <button
                className="absolute left-3 sm:left-8 text-white/80 hover:text-white p-2"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Previous image"
              >
                <ChevronLeft size={40} />
              </button>
              <button
                className="absolute right-3 sm:right-8 text-white/80 hover:text-white p-2"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Next image"
              >
                <ChevronRight size={40} />
              </button>
            </>
          )}

          <div
            className="relative h-[80vh] w-[90vw] max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageWithFallback
              src={list[active] ?? ""}
              alt={alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          {list.length > 1 && (
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/70 text-sm tracking-wide">
              {active + 1} / {list.length}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

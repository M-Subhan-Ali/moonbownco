import Image from "next/image";
import Link from "next/link";
import type { SiteSettings } from "@/lib/types";

const HERO_IMAGE = "/products/IMG_0165.jpg.jpeg";

export function HeroBanner({ settings }: { settings: SiteSettings }) {
  return (
    <section className="relative h-[80vh] min-h-[460px] sm:h-[88vh] sm:min-h-[560px] w-full flex items-center justify-center text-center text-white overflow-hidden">
      {/* Ken-burns background — `priority` preloads the LCP image so it shows
          instantly instead of popping in after a low-priority CSS background. */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center animate-kenburns"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />

      <div className="relative z-10 px-6">
        <p
          className="tracking-[0.25em] sm:tracking-[0.4em] text-[10px] sm:text-sm uppercase text-accent animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          {settings.hero_tagline}
        </p>
        <h1
          className="mt-3 sm:mt-4 font-serif text-5xl sm:text-7xl md:text-8xl tracking-wide animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          <span className="gold-text">{settings.hero_title}</span>
        </h1>
        <p
          className="mx-auto mt-4 sm:mt-5 max-w-xl text-sm md:text-base text-white/85 animate-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          {settings.hero_subtitle}
        </p>
        <div
          className="mt-9 animate-fade-up"
          style={{ animationDelay: "0.7s" }}
        >
          <Link
            href="/catalog"
            className="shine inline-flex items-center justify-center bg-secondary hover:bg-accent text-white h-14 px-10 text-sm uppercase tracking-[0.2em] transition-colors duration-300"
          >
            All Products
          </Link>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/70 animate-float">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  );
}

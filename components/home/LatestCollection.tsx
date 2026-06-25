import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export function LatestCollection() {
  return (
    <section className="relative my-20 h-[60vh] min-h-[380px] flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center animate-kenburns"
          style={{
            backgroundImage:
              "url(/products/A47F0C95-8A15-46B6-83FB-35B658945610.jpg.jpeg)",
          }}
        />
      </div>
      <div className="absolute inset-0 bg-black/45" />
      <Reveal className="relative z-10">
        <p className="tracking-[0.4em] text-xs uppercase text-accent">
          Latest Collection
        </p>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl md:text-7xl">
          <span className="gold-text">MOONLIGHT</span>
        </h2>
        <Link
          href="/catalog"
          className="shine mt-7 inline-flex items-center justify-center bg-secondary hover:bg-accent text-white px-9 py-4 text-sm uppercase tracking-[0.2em] transition-colors duration-300"
        >
          Shop Now
        </Link>
      </Reveal>
    </section>
  );
}

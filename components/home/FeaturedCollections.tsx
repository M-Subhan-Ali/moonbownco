import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/ui/motion/Parallax";
import { SectionHeading } from "./SectionHeading";
import type { Collection } from "@/lib/types";

export function FeaturedCollections({
  collections,
}: {
  collections: Collection[];
}) {
  if (collections.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      <SectionHeading eyebrow="Curated">Signature Collections</SectionHeading>
      <div className="grid gap-4 md:grid-cols-2">
        {collections.map((c, i) => (
          <Reveal key={c.id} delay={i * 120} variant={i % 2 === 0 ? "left" : "right"}>
            <Link
              href={`/collections/${c.slug}`}
              className="group relative block aspect-[3/2] sm:aspect-[16/9] overflow-hidden"
            >
              <Parallax className="absolute inset-0" distance={50}>
                <div
                  className="absolute -inset-[8%] bg-cover bg-center transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${c.image ?? ""})` }}
                />
              </Parallax>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-3 border border-accent/0 group-hover:border-accent/60 transition-all duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl">
                  <span className="gold-text">{c.name}</span>
                </h3>
                {c.description && (
                  <p className="mt-2 max-w-md text-xs sm:text-sm text-white/85 line-clamp-2">
                    {c.description}
                  </p>
                )}
                <span className="mt-4 text-xs uppercase tracking-[0.25em] text-accent">
                  Explore →
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

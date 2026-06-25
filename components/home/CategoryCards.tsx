import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

const cards = [
  {
    title: "Necklace Collection",
    href: "/collections/necklaces",
    image: "/products/50B7C7AE-2ECD-4231-83F6-B978525EC927.jpg.jpeg",
  },
  {
    title: "Ring's Collection",
    href: "/collections/rings",
    image: "/products/8D5920BA-9C4E-43A3-9E72-9EAE984D9D08.jpg.jpeg",
  },
  {
    title: "Bridal Sets",
    href: "/collections/bridal-sets",
    image: "/products/613C4392-95A9-4D9B-A95F-482D08EF599F.jpg.jpeg",
  },
];

export function CategoryCards() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-20">
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((c, i) => (
          <Reveal
            key={c.href}
            delay={i * 120}
            variant={(["left", "up", "right"] as const)[i] ?? "up"}
          >
            <Link
              href={c.href}
              className="group relative block aspect-[3/4] overflow-hidden"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                style={{ backgroundImage: `url(${c.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-colors duration-500" />
              {/* gold frame on hover */}
              <div className="absolute inset-3 border border-accent/0 group-hover:border-accent/70 transition-all duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-10 text-white">
                <h3 className="font-serif text-2xl md:text-3xl transition-transform duration-500 group-hover:-translate-y-1">
                  {c.title}
                </h3>
                <span className="mt-3 overflow-hidden text-xs uppercase tracking-[0.25em] text-accent">
                  <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">
                    Shop Now →
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

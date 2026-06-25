import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  {
    title: "Necklaces",
    href: "/collections/necklaces",
    image: "/products/30DB7BB8-4299-485C-A6D5-1705060E0848.jpg.jpeg",
  },
  {
    title: "Rings",
    href: "/collections/rings",
    image: "/products/05C58F57-E24B-4CD6-9F52-3269C4C97E74.jpg.jpeg",
  },
  {
    title: "All Collection",
    href: "/catalog",
    image: "/products/D67FFEA8-129B-42E7-BC87-06CCEE267460.jpg.jpeg",
  },
];

export function DiscoverSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.href} delay={i * 120} variant="zoom">
            <Link href={it.href} className="group block text-center">
              <div className="relative aspect-square overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${it.image})` }}
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
              </div>
              <h3 className="mt-5 font-serif text-2xl transition-colors group-hover:text-secondary">
                {it.title}
              </h3>
              <span className="text-xs uppercase tracking-[0.25em] text-secondary">
                Discover Now →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

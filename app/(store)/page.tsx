import { HeroBanner } from "@/components/home/HeroBanner";
import { CategoryCards } from "@/components/home/CategoryCards";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { LatestCollection } from "@/components/home/LatestCollection";
import { DiscoverSection } from "@/components/home/DiscoverSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { SectionHeading } from "@/components/home/SectionHeading";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getCollections, getProducts, getSettings } from "@/lib/data";

export default async function HomePage() {
  const [settings, featured, bestSellers, collections] = await Promise.all([
    getSettings(),
    getProducts({ featured: true }),
    getProducts({ bestSeller: true }),
    getCollections({ featured: true }),
  ]);

  return (
    <>
      <HeroBanner settings={settings} />
      <CategoryCards />
      <FeaturedCollections collections={collections} />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <SectionHeading eyebrow="Handpicked For You">
          Featured Products
        </SectionHeading>
        <ProductGrid products={featured.slice(0, 8)} />
      </section>

      <LatestCollection />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <SectionHeading eyebrow="Loved By Many">Best Sellers</SectionHeading>
        <ProductGrid products={bestSellers.slice(0, 8)} />
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <SectionHeading eyebrow="Explore">Discover</SectionHeading>
      </section>

      <DiscoverSection />
      <WhyChooseUs />
    </>
  );
}

import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { getSettings } from "@/lib/data";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <>
      <AnnouncementBar text={settings.announcement_bar ?? ""} />
      <Header />
      <main className="min-h-[60vh]">{children}</main>
      <Footer settings={settings} />
      <CartDrawer />
    </>
  );
}

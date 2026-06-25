import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "@/components/cart/CartContext";
import { WishlistProvider } from "@/components/wishlist/WishlistContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Moonbow & Co — Timeless Jewelry, Lahore",
    template: "%s | Moonbow & Co",
  },
  description:
    "Moonbow & Co — handcrafted jewelry from Lahore, Pakistan. Necklaces, rings & bridal sets designed to add sparkle to every moment.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        <CartProvider>
          <WishlistProvider>
            {children}
            <Toaster
              position="bottom-center"
              toastOptions={{ style: { background: "#1a1a1a", color: "#fff" } }}
            />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}

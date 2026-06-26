"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings,
  LogOut,
  Store,
  Layers,
  Star,
} from "lucide-react";
import { notify } from "@/lib/notify";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/collections", label: "Collections", icon: Layers },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    notify.success("Logged out");
    router.replace("/login");
    router.refresh();
  }

  return (
    <aside className="w-16 sm:w-56 shrink-0 bg-primary text-white/80 flex flex-col">
      <Link
        href="/admin"
        className="h-16 flex items-center justify-center sm:justify-start sm:px-5 font-serif text-lg text-white border-b border-white/10"
      >
        <span className="hidden sm:inline">Moonbow Admin</span>
        <span className="sm:hidden">M</span>
      </Link>
      <nav className="flex-1 py-4 space-y-1">
        {links.map((l) => {
          const active = l.exact
            ? pathname === l.href
            : pathname.startsWith(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "flex items-center gap-3 px-3 sm:px-5 py-2.5 text-sm justify-center sm:justify-start",
                active
                  ? "bg-white/10 text-white border-l-2 border-accent"
                  : "hover:bg-white/5"
              )}
            >
              <l.icon size={18} />
              <span className="hidden sm:inline">{l.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 py-2">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 sm:px-5 py-2.5 text-sm justify-center sm:justify-start hover:bg-white/5"
        >
          <Store size={18} />
          <span className="hidden sm:inline">View Store</span>
        </Link>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 sm:px-5 py-2.5 text-sm justify-center sm:justify-start hover:bg-white/5"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </aside>
  );
}

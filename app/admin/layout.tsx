import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { usingLocalData } from "@/lib/data";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!(await isAuthenticated())) redirect("/login?redirect=/admin");

  return (
    <div className="min-h-screen flex bg-bg">
      <AdminSidebar />
      <div className="flex-1 min-w-0">
        {usingLocalData && (
          <div className="bg-amber-100 text-amber-900 text-xs px-4 py-2 text-center">
            Demo mode — using local seed data. Configure Supabase env vars for
            persistent storage.
          </div>
        )}
        <main className="p-5 sm:p-8 max-w-6xl mx-auto">{children}</main>
      </div>
    </div>
  );
}

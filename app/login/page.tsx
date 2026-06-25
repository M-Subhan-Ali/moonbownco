import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Admin Login" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { redirect: redirectTo } = await searchParams;
  if (await isAuthenticated()) redirect(redirectTo || "/admin");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg px-4">
      <Link href="/" className="font-serif text-3xl mb-8">
        Moonbow <span className="text-secondary">&amp;</span> Co
      </Link>
      <div className="w-full max-w-sm bg-surface border border-border p-8">
        <h1 className="font-serif text-2xl text-center mb-1">Admin Login</h1>
        <p className="text-center text-muted text-sm mb-6">
          Sign in to manage your store.
        </p>
        <LoginForm redirectTo={redirectTo || "/admin"} />
      </div>
    </div>
  );
}

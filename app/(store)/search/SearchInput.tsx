"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

export function SearchInput({ initial = "" }: { initial?: string }) {
  const router = useRouter();
  const [q, setQ] = useState(initial);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/search?q=${encodeURIComponent(q.trim())}`);
      }}
      className="relative mx-auto max-w-xl"
    >
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
      />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        autoFocus
        placeholder="Search for rings, necklaces, bridal sets…"
        className="w-full border border-border bg-surface py-3.5 pl-11 pr-4 text-sm outline-none focus:border-secondary"
      />
    </form>
  );
}

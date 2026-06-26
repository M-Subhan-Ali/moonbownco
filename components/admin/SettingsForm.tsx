"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { notify } from "@/lib/notify";
import { Button } from "@/components/ui/Button";
import type { SiteSettings } from "@/lib/types";

const fields: { key: string; label: string; textarea?: boolean }[] = [
  { key: "announcement_bar", label: "Announcement Bar Text", textarea: true },
  { key: "hero_tagline", label: "Hero Tagline" },
  { key: "hero_title", label: "Hero Title" },
  { key: "hero_subtitle", label: "Hero Subtitle", textarea: true },
  { key: "phone", label: "Contact Phone" },
  { key: "email", label: "Contact Email" },
  { key: "address", label: "Address" },
  { key: "instagram_url", label: "Instagram URL" },
  { key: "tiktok_url", label: "TikTok URL" },
];

const input =
  "w-full border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-secondary";

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const router = useRouter();
  const [values, setValues] = useState<SiteSettings>(settings);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    setSaving(false);
    if (res.ok) {
      notify.success("Settings saved");
      router.refresh();
    } else {
      notify.error("Save failed");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
      {fields.map((f) => (
        <div key={f.key}>
          <label className="block text-sm font-medium mb-1.5">{f.label}</label>
          {f.textarea ? (
            <textarea
              className={input}
              rows={2}
              value={values[f.key] ?? ""}
              onChange={(e) =>
                setValues((v) => ({ ...v, [f.key]: e.target.value }))
              }
            />
          ) : (
            <input
              className={input}
              value={values[f.key] ?? ""}
              onChange={(e) =>
                setValues((v) => ({ ...v, [f.key]: e.target.value }))
              }
            />
          )}
        </div>
      ))}
      <Button type="submit" disabled={saving}>
        {saving ? "Saving…" : "Save Settings"}
      </Button>
    </form>
  );
}

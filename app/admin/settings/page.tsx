import { SettingsForm } from "@/components/admin/SettingsForm";
import { getSettings } from "@/lib/data";

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-3xl">Site Settings</h1>
      <p className="text-muted text-sm">
        Edit your storefront content without touching code.
      </p>
      <SettingsForm settings={settings} />
    </div>
  );
}

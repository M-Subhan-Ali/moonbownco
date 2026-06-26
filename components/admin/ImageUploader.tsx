"use client";

import { useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { notify } from "@/lib/notify";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";

export function ImageUploader({
  value,
  onChange,
}: {
  value: string[];
  onChange: (urls: string[]) => void;
}) {
  const [uploading, setUploading] = useState(false);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    const uploaded: string[] = [];
    for (const file of Array.from(files)) {
      const fd = new FormData();
      fd.append("file", file);
      try {
        const res = await fetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (res.ok && data.url) uploaded.push(data.url);
        else notify.error(data.error || "Upload failed");
      } catch {
        notify.error("Upload failed");
      }
    }
    onChange([...value, ...uploaded]);
    setUploading(false);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {value.map((url, i) => (
          <div key={i} className="relative h-24 w-20 bg-bg overflow-hidden group">
            <ImageWithFallback
              src={url}
              alt={`Image ${i + 1}`}
              fill
              sizes="80px"
              className="object-cover"
            />
            <button
              type="button"
              onClick={() => onChange(value.filter((_, idx) => idx !== i))}
              className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5"
              aria-label="Remove image"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        <label className="h-24 w-20 border-2 border-dashed border-border flex flex-col items-center justify-center cursor-pointer text-muted hover:border-secondary hover:text-secondary text-xs gap-1">
          <ImagePlus size={20} />
          {uploading ? "…" : "Add"}
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </label>
      </div>
    </div>
  );
}

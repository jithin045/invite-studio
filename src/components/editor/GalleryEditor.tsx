"use client";

import { useState } from "react";
import { Trash2, Upload } from "lucide-react";
import { compressImageToDataUrl } from "@/lib/compressImage";

interface GalleryEditorProps {
  gallery: string[];
  onChange: (next: string[]) => void;
}

export default function GalleryEditor({
  gallery,
  onChange,
}: GalleryEditorProps) {
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    setIsUploading(true);
    try {
      const remaining = Math.max(0, 6 - gallery.length);
      const uploaded = await Promise.all(
        files
          .slice(0, remaining)
          .map((file) => compressImageToDataUrl(file, 900, 0.72))
      );
      onChange([...gallery, ...uploaded]);
    } catch {
      alert("Could not process one of the selected photos.");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  return (
    <section className="rounded-2xl border border-[#C59B43]/30 bg-white p-4 space-y-3 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[#1F4E3D]">
          Photo Gallery ({gallery.length}/6)
        </h3>
        {gallery.length < 6 && (
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#FAF7F0] border border-[#C59B43]/40 px-2.5 py-1 text-xs font-medium text-[#1F4E3D] hover:bg-[#EFE8D8]">
            <Upload className="h-3.5 w-3.5" />
            {isUploading ? "Processing..." : "Add Photos"}
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        )}
      </div>

      {gallery.length === 0 ? (
        <p className="text-xs text-[#6B5D50]">
          Upload up to 6 photos from your phone or computer.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-2.5">
          {gallery.map((src, idx) => (
            <div
              key={idx}
              className="relative aspect-square overflow-hidden rounded-xl border border-[#C59B43]/30"
            >
              <img
                src={src}
                alt={`Gallery ${idx + 1}`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => onChange(gallery.filter((_, i) => i !== idx))}
                className="absolute top-1.5 right-1.5 rounded-full bg-black/65 p-1 text-white hover:bg-red-600"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { compressImageFile } from "@/lib/image-compress";

interface StepMessage2Props {
  message2: string;
  message2Images: string[];
  onChange: (value: string) => void;
  onChangeImages: (images: string[]) => void;
}

const MAX_MSG2_IMAGES = 4;

export function StepMessage2({
  message2,
  message2Images,
  onChange,
  onChangeImages,
}: StepMessage2Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [alert, setAlert] = useState<string | null>(null);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setAlert(null);

    if (message2Images.length >= MAX_MSG2_IMAGES) {
      setAlert(`Maximum ${MAX_MSG2_IMAGES} images allowed for Message 2.`);
      return;
    }

    const imageFiles = Array.from(fileList).filter((f) =>
      f.type.startsWith("image/")
    );
    if (imageFiles.length === 0) {
      setAlert("Please select valid image files.");
      return;
    }

    const slots = MAX_MSG2_IMAGES - message2Images.length;
    const toProcess = imageFiles.slice(0, slots);
    if (imageFiles.length > slots) {
      setAlert(`Added ${toProcess.length} image(s); max ${MAX_MSG2_IMAGES} total.`);
    }

    setIsCompressing(true);
    try {
      const compressed = await Promise.all(
        toProcess.map((f) => compressImageFile(f))
      );
      onChangeImages([...message2Images, ...compressed]);
    } catch {
      setAlert("Could not process image. Please try another file.");
    } finally {
      setIsCompressing(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#0B3A53]">
          Message 2 &amp; Special Photo (Final Lotus Collage) 🪷
        </h2>
        <p className="text-sm text-[#0B3A53]/70">
          Write your second romantic message and optionally attach up to{" "}
          {MAX_MSG2_IMAGES} special image(s) to display with it below the lotus
          collage.
        </p>
      </div>

      <textarea
        rows={5}
        value={message2}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`Every single picture here reminds me how lucky I am to have you.\nLike a lotus blooming softly above the water, you brighten every room.\nHere's to a thousand more sweet memories together! 🪷💖`}
        className="w-full rounded-2xl border border-[#FFD6E7] bg-[#FFF4F8]/80 p-4 text-sm text-[#5C1B3A] placeholder:text-[#5C1B3A]/40 focus:border-[#E84A8A] focus:outline-none focus:ring-2 focus:ring-[#FF8FB8]/30"
      />

      {/* Image Uploader for Message 2 */}
      <div className="space-y-3 rounded-2xl border border-[#FFD6E7] bg-[#FFF4F8]/70 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#5C1B3A]">
            Special Image(s) for Message 2 ({message2Images.length}/
            {MAX_MSG2_IMAGES})
          </span>
        </div>

        <div
          onClick={() => fileRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileRef.current?.click();
            }
          }}
          className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#FF8FB8] bg-white/75 p-4 text-center transition hover:bg-white"
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => void handleFiles(e.target.files)}
          />
          <ImagePlus className="mb-1.5 h-6 w-6 text-[#E84A8A]" />
          <p className="text-xs font-bold text-[#5C1B3A]">
            {isCompressing
              ? "Compressing image(s)... ✨"
              : "Tap to add special photo(s) for Message 2"}
          </p>
        </div>

        {alert && (
          <p className="text-xs font-semibold text-[#E84A8A]">{alert}</p>
        )}

        {message2Images.length > 0 && (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {message2Images.map((src, idx) => (
              <div
                key={idx}
                className="relative aspect-square overflow-hidden rounded-xl border border-[#FFD6E7] bg-white p-1"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`Message 2 image ${idx + 1}`}
                  className="h-full w-full rounded-lg object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    onChangeImages(message2Images.filter((_, i) => i !== idx))
                  }
                  aria-label={`Remove Message 2 image ${idx + 1}`}
                  className="absolute right-2 top-2 rounded-full bg-white/90 p-1 text-rose-500 shadow hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

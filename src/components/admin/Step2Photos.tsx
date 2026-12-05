"use client";

import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Sparkles, Trash2 } from "lucide-react";
import { compressImageFile } from "@/lib/image-compress";
import { pickUnusedLine } from "@/lib/pickup-lines";

export interface DraftPhoto {
  id: string;
  dataUrl: string;
  line: string;
}

interface Step2PhotosProps {
  photos: DraftPhoto[];
  onChange: (photos: DraftPhoto[]) => void;
}

const MAX_PHOTOS = 12;

export function Step2Photos({ photos, onChange }: Step2PhotosProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [limitAlert, setLimitAlert] = useState<string | null>(null);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setLimitAlert(null);

    if (photos.length >= MAX_PHOTOS) {
      setLimitAlert(
        "Maximum 12/12 photos reached! Remove one before adding another."
      );
      return;
    }

    const imageFiles = Array.from(fileList).filter((f) =>
      f.type.startsWith("image/")
    );
    if (imageFiles.length === 0) {
      setLimitAlert("Please choose valid image files (JPG, PNG, or WebP).");
      return;
    }

    const availableSlots = MAX_PHOTOS - photos.length;
    const filesToProcess = imageFiles.slice(0, availableSlots);
    if (imageFiles.length > availableSlots) {
      setLimitAlert(
        `Maximum 12 photos allowed — added ${filesToProcess.length} and blocked the 13th+!`
      );
    }

    setIsCompressing(true);
    try {
      const used = photos.map((p) => p.line);
      const compressed: DraftPhoto[] = [];
      for (const file of filesToProcess) {
        const line = pickUnusedLine(used);
        used.push(line);
        compressed.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          dataUrl: await compressImageFile(file),
          line,
        });
      }
      onChange([...photos, ...compressed]);
    } catch {
      setLimitAlert("Could not process one of the images. Try another file.");
    } finally {
      setIsCompressing(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const removePhoto = (idx: number) => {
    onChange(photos.filter((_, i) => i !== idx));
    setLimitAlert(null);
  };

  const movePhoto = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= photos.length) return;
    const next = [...photos];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  };

  const updateLine = (idx: number, line: string) => {
    onChange(photos.map((p, i) => (i === idx ? { ...p, line } : p)));
  };

  const suggestLine = (idx: number) => {
    const used = photos.map((p) => p.line);
    const nextLine = pickUnusedLine(used);
    updateLine(idx, nextLine);
  };

  const atLimit = photos.length >= MAX_PHOTOS;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-[#0B3A53]">
            Photo Album &amp; Romantic Lines 📸
          </h2>
          <p className="text-sm text-[#0B3A53]/70">
            Upload up to 12 photos and add a unique pickup line or greeting for
            each page.
          </p>
        </div>
        <span
          className={`rounded-full px-3.5 py-1 text-xs font-bold ${
            atLimit
              ? "border border-[#FFC93C] bg-[#FFC93C]/35 text-[#7A4A1E]"
              : "border border-[#5CDBFF] bg-[#B8EFFF]/80 text-[#0B3A53]"
          }`}
        >
          {photos.length}/12
        </span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!atLimit) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          void handleFiles(e.dataTransfer.files);
        }}
        onClick={() => {
          if (atLimit) {
            setLimitAlert("12/12 limit reached! Remove a photo first.");
            return;
          }
          inputRef.current?.click();
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (!atLimit) inputRef.current?.click();
          }
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
          atLimit
            ? "cursor-not-allowed border-[#B8EFFF] bg-white/45 opacity-70"
            : isDragging
              ? "scale-[1.01] border-[#00C8FF] bg-[#8CE5FF]/35"
              : "border-[#5CDBFF] bg-white/65 hover:bg-white/90"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => void handleFiles(e.target.files)}
        />
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3F8FF] text-[#00C8FF]">
          <ImagePlus className="h-6 w-6" />
        </div>
        <p className="text-sm font-semibold text-[#0B3A53]">
          {isCompressing
            ? "Compressing photos gently... ✨"
            : atLimit
              ? "Maximum 12 photos reached!"
              : "Tap to select photos or drag & drop here"}
        </p>
        <p className="mt-1 text-xs text-[#0B3A53]/60">
          Use &ldquo;Auto-suggest&rdquo; to pick a non-repeating romantic line!
        </p>
      </div>

      {limitAlert && (
        <div className="rounded-2xl border border-[#FFC93C] bg-[#FFC93C]/20 px-4 py-2.5 text-xs font-semibold text-[#7A4A1E]">
          {limitAlert}
        </div>
      )}

      {photos.length === 0 ? (
        <div className="rounded-2xl border border-[#B8EFFF] bg-white/55 p-5 text-center text-xs text-[#0B3A53]/65">
          No photos uploaded yet — add 1 to 12 photos for the flipbook &amp;
          lotus collage!
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {photos.map((photo, idx) => (
            <div
              key={photo.id}
              className="flex gap-3 rounded-2xl border border-[#B8EFFF] bg-white/90 p-3 shadow-sm"
            >
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#E3F8FF]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.dataUrl}
                  alt={`Photo ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-1 top-1 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold text-[#0B3A53]">
                  #{idx + 1}
                </span>
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5">
                <textarea
                  rows={2}
                  value={photo.line}
                  onChange={(e) => updateLine(idx, e.target.value)}
                  placeholder="Write a romantic pickup line or greeting..."
                  maxLength={140}
                  className="w-full resize-none rounded-xl border border-[#B8EFFF] bg-[#E3F8FF]/40 px-2.5 py-1.5 text-xs text-[#0B3A53] placeholder:text-[#0B3A53]/40 focus:border-[#00C8FF] focus:outline-none"
                />

                <div className="flex flex-wrap items-center justify-between gap-1">
                  <button
                    type="button"
                    onClick={() => suggestLine(idx)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#E3F8FF] px-2.5 py-1 text-[10px] font-bold text-[#00C8FF] hover:bg-[#B8EFFF]"
                  >
                    <Sparkles className="h-3 w-3" /> Auto-suggest
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => movePhoto(idx, -1)}
                      aria-label="Move earlier"
                      className="rounded-lg bg-[#E3F8FF] p-1 text-[#0B3A53] disabled:opacity-35 hover:bg-[#B8EFFF]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === photos.length - 1}
                      onClick={() => movePhoto(idx, 1)}
                      aria-label="Move later"
                      className="rounded-lg bg-[#E3F8FF] p-1 text-[#0B3A53] disabled:opacity-35 hover:bg-[#B8EFFF]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      aria-label={`Remove photo ${idx + 1}`}
                      className="rounded-lg bg-rose-50 p-1 text-rose-500 hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

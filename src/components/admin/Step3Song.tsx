"use client";

import React, { useRef, useState } from "react";
import { Link2, Music, Upload } from "lucide-react";

export interface DraftSong {
  title: string;
  artist: string;
  audioSource: string;
  fileName?: string;
}

interface Step3SongProps {
  song: DraftSong;
  onChange: (song: DraftSong) => void;
}

const MAX_AUDIO_MB = 8;

export function Step3Song({ song, onChange }: Step3SongProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<"upload" | "link">(
    song.audioSource.startsWith("http") ? "link" : "upload"
  );
  const [error, setError] = useState<string | null>(null);

  const handleAudioFile = (file: File | undefined) => {
    if (!file) return;
    setError(null);
    if (file.size > MAX_AUDIO_MB * 1024 * 1024) {
      setError(
        `Audio file is larger than ${MAX_AUDIO_MB}MB. Please pick a smaller MP3 or paste a direct audio link.`
      );
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => setError("Could not read audio file.");
    reader.onload = () => {
      onChange({
        ...song,
        audioSource: String(reader.result),
        fileName: file.name,
        title: song.title || file.name.replace(/\.[^.]+$/, ""),
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#0B3A53]">
          Favourite Song 🎵
        </h2>
        <p className="text-sm text-[#0B3A53]/70">
          This plays automatically with a soft fade-in during the personal
          letter!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="songTitle"
            className="mb-1.5 block text-xs font-semibold text-[#0B3A53]/85"
          >
            Song Title *
          </label>
          <input
            id="songTitle"
            type="text"
            value={song.title}
            onChange={(e) => onChange({ ...song, title: e.target.value })}
            placeholder="e.g. Golden Hour"
            className="w-full rounded-2xl border border-[#B8EFFF] bg-white/90 px-4 py-3 text-sm text-[#0B3A53] focus:border-[#00C8FF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="songArtist"
            className="mb-1.5 block text-xs font-semibold text-[#0B3A53]/85"
          >
            Artist Name
          </label>
          <input
            id="songArtist"
            type="text"
            value={song.artist}
            onChange={(e) => onChange({ ...song, artist: e.target.value })}
            placeholder="e.g. JVKE"
            className="w-full rounded-2xl border border-[#B8EFFF] bg-white/90 px-4 py-3 text-sm text-[#0B3A53] focus:border-[#00C8FF] focus:outline-none"
          />
        </div>
      </div>

      {/* Mode Switch */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setMode("upload")}
          className={`flex items-center justify-center gap-2 rounded-2xl border p-3 text-xs font-bold transition ${
            mode === "upload"
              ? "border-[#00C8FF] bg-[#8CE5FF]/35 text-[#0B3A53]"
              : "border-[#B8EFFF] bg-white/70 text-[#0B3A53]/75"
          }`}
        >
          <Upload className="h-4 w-4" /> Upload MP3 / Audio
        </button>

        <button
          type="button"
          onClick={() => setMode("link")}
          className={`flex items-center justify-center gap-2 rounded-2xl border p-3 text-xs font-bold transition ${
            mode === "link"
              ? "border-[#00C8FF] bg-[#8CE5FF]/35 text-[#0B3A53]"
              : "border-[#B8EFFF] bg-white/70 text-[#0B3A53]/75"
          }`}
        >
          <Link2 className="h-4 w-4" /> Paste Audio URL
        </button>
      </div>

      {mode === "upload" ? (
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
          className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#5CDBFF] bg-white/65 p-6 text-center transition hover:bg-white/90"
        >
          <input
            ref={fileRef}
            type="file"
            accept="audio/*,.mp3,.wav,.m4a,.ogg"
            className="hidden"
            onChange={(e) => handleAudioFile(e.target.files?.[0])}
          />
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E3F8FF] text-[#00C8FF]">
            <Music className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-[#0B3A53]">
            {song.fileName
              ? `Selected: ${song.fileName} ✅`
              : "Tap to upload an MP3 / WAV file (max 8MB)"}
          </p>
          <p className="mt-1 text-xs text-[#0B3A53]/60">
            Leave empty to use our built-in Sunflower Music Box melody!
          </p>
        </div>
      ) : (
        <div>
          <label
            htmlFor="songUrl"
            className="mb-1.5 block text-xs font-semibold text-[#0B3A53]/85"
          >
            Direct Audio URL (.mp3 / .wav)
          </label>
          <input
            id="songUrl"
            type="url"
            value={song.audioSource.startsWith("data:") ? "" : song.audioSource}
            onChange={(e) =>
              onChange({ ...song, audioSource: e.target.value, fileName: undefined })
            }
            placeholder="https://example.com/song.mp3"
            className="w-full rounded-2xl border border-[#B8EFFF] bg-white/90 px-4 py-3 text-sm text-[#0B3A53] focus:border-[#00C8FF] focus:outline-none"
          />
        </div>
      )}

      {error && (
        <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}

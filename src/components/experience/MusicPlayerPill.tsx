"use client";

import React from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { BirthdaySong } from "@/types/birthday";

interface MusicPlayerPillProps {
  song: BirthdaySong;
  isPlaying: boolean;
  volume: number;
  onTogglePlay: () => void;
  onVolumeChange: (val: number) => void;
}

export function MusicPlayerPill({
  song,
  isPlaying,
  volume,
  onTogglePlay,
  onVolumeChange,
}: MusicPlayerPillProps) {
  return (
    <div className="fixed right-3 top-14 z-40 flex items-center gap-2 rounded-full border-2 border-[#FFC93C] bg-white/90 px-3 py-1.5 text-[#0B3A53] shadow-lg backdrop-blur-md sm:right-5 sm:top-16">
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? "Pause song" : "Play song"}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#00C8FF] text-white shadow-sm transition hover:brightness-105 active:scale-95"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" />
        ) : (
          <Play className="ml-0.5 h-3.5 w-3.5" />
        )}
      </button>

      <div className="max-w-[115px] truncate text-left sm:max-w-[160px]">
        <p className="truncate text-[11px] font-extrabold leading-tight">
          🎵 {song.title}
        </p>
        {song.artist && (
          <p className="truncate text-[10px] opacity-65">{song.artist}</p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onVolumeChange(volume > 0 ? 0 : 0.75)}
        aria-label="Toggle mute"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#0B3A53]/75 hover:bg-[#E3F8FF] hover:text-[#0B3A53] sm:hidden"
      >
        {volume === 0 ? (
          <VolumeX className="h-3.5 w-3.5" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" />
        )}
      </button>

      <div className="hidden items-center gap-1.5 pl-1 sm:flex">
        <button
          type="button"
          onClick={() => onVolumeChange(volume > 0 ? 0 : 0.7)}
          aria-label="Toggle mute"
          className="text-[#0B3A53]/70 hover:text-[#0B3A53]"
        >
          {volume === 0 ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
          aria-label="Song volume"
          className="h-1.5 w-14 cursor-pointer accent-[#00C8FF]"
        />
      </div>
    </div>
  );
}

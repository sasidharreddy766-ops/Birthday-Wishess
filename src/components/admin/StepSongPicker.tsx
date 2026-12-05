"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Howl } from "howler";
import { CheckCircle2, Music, Pause, Play, Upload, Youtube } from "lucide-react";
import type { SongMode } from "@/types/birthday";
import {
  extractYouTubeVideoId,
  isSpotifyUrl,
  SPOTIFY_UNSUPPORTED_MESSAGE,
} from "@/lib/youtube";
import { loadYouTubeIframeApi, type YTPlayerInstance } from "@/lib/youtube-api";

export interface DraftSongConfig {
  mode: SongMode;
  title: string;
  artist: string;
  audioSource: string;
  fileName?: string;
  youtubeInput: string;
  youtubeId?: string;
}

interface StepSongPickerProps {
  heading: string;
  subtitle: string;
  song: DraftSongConfig;
  onChange: (song: DraftSongConfig) => void;
}

const MAX_AUDIO_MB = 2.5;

export function StepSongPicker({
  heading,
  subtitle,
  song,
  onChange,
}: StepSongPickerProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const ytContainerId = useId().replace(/:/g, "");
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const howlRef = useRef<Howl | null>(null);

  const [tab, setTab] = useState<"upload" | "youtube" | "spotify">(
    song.mode === "youtube" ? "youtube" : "upload"
  );
  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const stopTestPlayers = () => {
    howlRef.current?.unload();
    howlRef.current = null;
    try {
      ytPlayerRef.current?.destroy();
    } catch {
      // ignore destroy errors
    }
    ytPlayerRef.current = null;
    setIsTesting(false);
  };

  useEffect(() => {
    return () => {
      stopTestPlayers();
    };
  }, []);

  const handleAudioFile = (file: File | undefined) => {
    if (!file) return;
    stopTestPlayers();
    setStatusMsg(null);
    if (file.size > MAX_AUDIO_MB * 1024 * 1024) {
      setStatusMsg({
        type: "error",
        text: `File exceeds ${MAX_AUDIO_MB}MB limit. Pick a smaller MP3/M4A or paste a YouTube link.`,
      });
      return;
    }

    const reader = new FileReader();
    reader.onerror = () =>
      setStatusMsg({ type: "error", text: "Could not read audio file." });
    reader.onload = () => {
      onChange({
        ...song,
        mode: "audio",
        audioSource: String(reader.result),
        fileName: file.name,
        title: song.title || file.name.replace(/\.[^.]+$/, ""),
      });
      setStatusMsg({
        type: "ok",
        text: `Loaded "${file.name}" ready for upload!`,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleLinkChange = (value: string) => {
    stopTestPlayers();
    if (isSpotifyUrl(value)) {
      setStatusMsg({ type: "error", text: SPOTIFY_UNSUPPORTED_MESSAGE });
      onChange({
        ...song,
        youtubeInput: value,
        youtubeId: undefined,
      });
      return;
    }

    const ytId = extractYouTubeVideoId(value);
    if (value.trim() && !ytId) {
      setStatusMsg({
        type: "error",
        text: "Couldn't find a valid YouTube video ID in that link.",
      });
    } else if (ytId) {
      setStatusMsg({
        type: "ok",
        text: `Valid YouTube ID detected (${ytId}) — click Test Play to verify!`,
      });
    } else {
      setStatusMsg(null);
    }

    onChange({
      ...song,
      mode: "youtube",
      youtubeInput: value,
      youtubeId: ytId ?? undefined,
    });
  };

  const handleTestPlay = async () => {
    if (isTesting) {
      stopTestPlayers();
      return;
    }

    if (tab === "upload") {
      const src = song.audioSource || "/api/demo-audio";
      const sound = new Howl({
        src: [src],
        format: src.startsWith("/api/demo-audio")
          ? ["wav"]
          : ["mp3", "m4a", "wav"],
        html5: true,
        volume: 0.75,
        onend: () => setIsTesting(false),
        onloaderror: () => {
          setStatusMsg({
            type: "error",
            text: "Unable to play this audio file in browser.",
          });
          setIsTesting(false);
        },
      });
      howlRef.current = sound;
      sound.play();
      setIsTesting(true);
      setStatusMsg({ type: "ok", text: "Playing uploaded audio preview 🎵" });
      return;
    }

    // YouTube test play via official IFrame Player API
    const ytId = extractYouTubeVideoId(song.youtubeInput);
    if (!ytId) {
      setStatusMsg({
        type: "error",
        text: isSpotifyUrl(song.youtubeInput)
          ? SPOTIFY_UNSUPPORTED_MESSAGE
          : "Please paste a valid YouTube URL first.",
      });
      return;
    }

    try {
      setIsTesting(true);
      setStatusMsg({ type: "ok", text: "Connecting to YouTube player..." });
      const YT = await loadYouTubeIframeApi();
      const player = new YT.Player(`yt-test-${ytContainerId}`, {
        height: "150",
        width: "100%",
        videoId: ytId,
        playerVars: {
          autoplay: 1,
          controls: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (ev) => {
            ev.target.setVolume(75);
            ev.target.playVideo();
            setStatusMsg({
              type: "ok",
              text: `YouTube video (${ytId}) is playing cleanly! ✅`,
            });
          },
          onError: () => {
            setStatusMsg({
              type: "error",
              text: "This YouTube video cannot be embedded (owner disabled playback). Pick another link or upload an MP3.",
            });
            setIsTesting(false);
          },
        },
      });
      ytPlayerRef.current = player;
    } catch {
      setStatusMsg({
        type: "error",
        text: "Could not load YouTube IFrame API (check internet connection).",
      });
      setIsTesting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#0B3A53]">{heading}</h2>
        <p className="text-sm text-[#0B3A53]/70">{subtitle}</p>
      </div>

      {/* Title & Artist */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0B3A53]/85">
            Song Title *
          </label>
          <input
            type="text"
            value={song.title}
            onChange={(e) => onChange({ ...song, title: e.target.value })}
            placeholder="e.g. Perfect"
            className="w-full rounded-2xl border border-[#B8EFFF] bg-white/90 px-4 py-3 text-sm text-[#0B3A53] focus:border-[#00C8FF] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#0B3A53]/85">
            Artist
          </label>
          <input
            type="text"
            value={song.artist}
            onChange={(e) => onChange({ ...song, artist: e.target.value })}
            placeholder="e.g. Ed Sheeran"
            className="w-full rounded-2xl border border-[#B8EFFF] bg-white/90 px-4 py-3 text-sm text-[#0B3A53] focus:border-[#00C8FF] focus:outline-none"
          />
        </div>
      </div>

      {/* 3 Input Mode Tabs */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => {
            stopTestPlayers();
            setTab("upload");
            setStatusMsg(null);
            onChange({ ...song, mode: "audio" });
          }}
          className={`flex items-center justify-center gap-1.5 rounded-2xl border p-2.5 text-xs font-bold transition ${
            tab === "upload"
              ? "border-[#00C8FF] bg-[#8CE5FF]/35 text-[#0B3A53]"
              : "border-[#B8EFFF] bg-white/70 text-[#0B3A53]/75"
          }`}
        >
          <Upload className="h-3.5 w-3.5" /> MP3 / M4A
        </button>

        <button
          type="button"
          onClick={() => {
            stopTestPlayers();
            setTab("youtube");
            setStatusMsg(null);
            onChange({ ...song, mode: "youtube" });
          }}
          className={`flex items-center justify-center gap-1.5 rounded-2xl border p-2.5 text-xs font-bold transition ${
            tab === "youtube"
              ? "border-[#00C8FF] bg-[#8CE5FF]/35 text-[#0B3A53]"
              : "border-[#B8EFFF] bg-white/70 text-[#0B3A53]/75"
          }`}
        >
          <Youtube className="h-3.5 w-3.5 text-rose-500" /> YouTube Link
        </button>

        <button
          type="button"
          onClick={() => {
            stopTestPlayers();
            setTab("spotify");
            setStatusMsg({ type: "error", text: SPOTIFY_UNSUPPORTED_MESSAGE });
          }}
          className={`flex items-center justify-center gap-1.5 rounded-2xl border p-2.5 text-xs font-bold transition ${
            tab === "spotify"
              ? "border-amber-400 bg-amber-50 text-amber-900"
              : "border-[#B8EFFF] bg-white/70 text-[#0B3A53]/75"
          }`}
        >
          🎧 Spotify
        </button>
      </div>

      {tab === "upload" && (
        <div className="space-y-3">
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
            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#5CDBFF] bg-white/70 p-5 text-center transition hover:bg-white/95"
          >
            <input
              ref={fileRef}
              type="file"
              accept="audio/*,.mp3,.m4a,.wav,.ogg"
              className="hidden"
              onChange={(e) => handleAudioFile(e.target.files?.[0])}
            />
            <Music className="mb-2 h-7 w-7 text-[#00C8FF]" />
            <p className="text-sm font-semibold text-[#0B3A53]">
              {song.fileName
                ? `Uploaded: ${song.fileName} ✅`
                : "Tap to upload MP3 / M4A (max 2.5MB, or paste a YouTube link)"}
            </p>
            <p className="mt-1 text-xs text-[#0B3A53]/60">
              Leave empty to use our built-in music-box melody!
            </p>
          </div>

          <button
            type="button"
            onClick={() => void handleTestPlay()}
            className="inline-flex items-center gap-2 rounded-xl border border-[#5CDBFF] bg-white px-4 py-2 text-xs font-bold text-[#0B3A53] shadow-sm hover:bg-[#E3F8FF]"
          >
            {isTesting ? (
              <>
                <Pause className="h-3.5 w-3.5" /> Stop Preview
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#00C8FF]" /> Test Play
              </>
            )}
          </button>
        </div>
      )}

      {tab === "youtube" && (
        <div className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="url"
              value={song.youtubeInput}
              onChange={(e) => handleLinkChange(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
              className="flex-1 rounded-2xl border border-[#B8EFFF] bg-white/90 px-4 py-3 text-sm text-[#0B3A53] focus:border-[#00C8FF] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => void handleTestPlay()}
              className="btn-primary inline-flex items-center justify-center gap-1.5 rounded-2xl px-5 py-3 text-xs font-bold"
            >
              {isTesting ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Stop Test
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> Test Play
                </>
              )}
            </button>
          </div>

          {/* Mini YouTube Test Player Container */}
          <div
            className={`overflow-hidden rounded-2xl border border-[#B8EFFF] bg-black/5 ${
              isTesting ? "block" : "hidden"
            }`}
          >
            <div id={`yt-test-${ytContainerId}`} />
          </div>
        </div>
      )}

      {tab === "spotify" && (
        <div className="space-y-3">
          <input
            type="url"
            value={song.youtubeInput}
            onChange={(e) => handleLinkChange(e.target.value)}
            placeholder="Paste link to check..."
            className="w-full rounded-2xl border border-amber-300 bg-white px-4 py-3 text-sm text-[#0B3A53] focus:outline-none"
          />
        </div>
      )}

      {statusMsg && (
        <div
          className={`flex items-start gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold ${
            statusMsg.type === "ok"
              ? "border-[#3FA34D]/40 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          {statusMsg.type === "ok" && (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3FA34D]" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}
    </div>
  );
}

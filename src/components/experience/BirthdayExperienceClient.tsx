"use client";

import React, { useEffect, useRef, useState } from "react";
import { Howl } from "howler";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { BirthdaySong, BirthdayUnlockedData } from "@/types/birthday";
import { THEMES, type ThemeId } from "@/lib/themes";
import { musicBox } from "@/lib/music-box";
import { loadYouTubeIframeApi, type YTPlayerInstance } from "@/lib/youtube-api";
import { FloatingHearts } from "./FloatingHearts";
import { LockScreen } from "./LockScreen";
import { SectionStep2Wishes } from "./SectionStep2Wishes";
import { SectionStep3Cake } from "./SectionStep3Cake";
import { SectionStep4SecondWishes } from "./SectionStep4SecondWishes";
import { SectionStep5Flipbook } from "./SectionStep5Flipbook";
import { SectionStep6LoveGame } from "./SectionStep6LoveGame";
import { MusicPlayerPill } from "./MusicPlayerPill";
import { SectionStep7OldLetter } from "./SectionStep7OldLetter";
import { SectionStep8CatsWishes } from "./SectionStep8CatsWishes";
import { SectionStep9LotusCollage } from "./SectionStep9LotusCollage";
import { SectionStep10Closing } from "./SectionStep10Closing";

interface BirthdayExperienceClientProps {
  slug: string;
  initialThemeId: ThemeId;
  initialUnlockedData: BirthdayUnlockedData | null;
}

type StoryStep = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
type VisualThemeMode = "initial" | "sunflower" | "lotus";

const STORY_LABELS: Array<{ step: StoryStep; label: string }> = [
  { step: 2, label: "Wishes" },
  { step: 3, label: "Cake" },
  { step: 4, label: "Sparkle" },
  { step: 5, label: "Album" },
  { step: 6, label: "Love?" },
  { step: 7, label: "Letter" },
  { step: 8, label: "Kitties" },
  { step: 9, label: "Collage" },
  { step: 10, label: "Closing" },
];

function inferAudioFormats(url: string): string[] {
  if (url.startsWith("/api/demo-audio")) return ["wav"];
  const mimeMatch = url.match(/^data:audio\/([a-zA-Z0-9.+-]+)/i);
  if (mimeMatch) {
    const sub = mimeMatch[1].toLowerCase();
    if (sub.includes("mpeg") || sub.includes("mp3")) return ["mp3"];
    if (sub.includes("wav")) return ["wav"];
    if (sub.includes("ogg")) return ["ogg"];
    if (sub.includes("mp4") || sub.includes("m4a")) return ["m4a", "mp4"];
  }
  const extMatch = url.split("?")[0].match(/\.([a-z0-9]+)$/i);
  if (extMatch) return [extMatch[1].toLowerCase()];
  return ["mp3", "wav", "ogg"];
}

export function BirthdayExperienceClient({
  slug,
  initialThemeId,
  initialUnlockedData,
}: BirthdayExperienceClientProps) {
  const prefersReduced = useReducedMotion();

  const [data, setData] = useState<BirthdayUnlockedData | null>(
    initialUnlockedData
  );
  const [storyStep, setStoryStep] = useState<StoryStep>(2);
  const [highestStep, setHighestStep] = useState<StoryStep>(2);
  const [visualMode, setVisualMode] = useState<VisualThemeMode>("initial");

  // Dual audio/YouTube state for Song 1 & Song 2
  const [activeSongSlot, setActiveSongSlot] = useState<1 | 2>(1);
  const [songPlaying, setSongPlaying] = useState(false);
  const [songVolume, setSongVolume] = useState(0.75);

  const howl1Ref = useRef<Howl | null>(null);
  const howl2Ref = useRef<Howl | null>(null);
  const yt1Ref = useRef<YTPlayerInstance | null>(null);
  const yt2Ref = useRef<YTPlayerInstance | null>(null);
  const fallbackActiveRef = useRef<1 | 2 | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const activeTheme = THEMES[data?.themeId ?? initialThemeId] ?? THEMES["sky-blue"];

  const themeCssVars = {
    "--theme-primary":
      visualMode === "lotus" ? "#E84A8A" : activeTheme.colors.primary,
    "--theme-accent":
      visualMode === "lotus" ? "#FF8FB8" : activeTheme.colors.accent,
    "--theme-soft":
      visualMode === "lotus" ? "#FFD6E7" : activeTheme.colors.soft,
    "--theme-card":
      visualMode === "lotus" ? "#FFD6E7" : activeTheme.colors.card,
    "--theme-bg":
      visualMode === "lotus" ? "#FFF4F8" : activeTheme.colors.bg,
    "--theme-bg-secondary":
      visualMode === "lotus" ? "#FFD6E7" : activeTheme.colors.bgSecondary,
    "--theme-text":
      visualMode === "lotus" ? "#5C1B3A" : activeTheme.colors.text,
    color:
      visualMode === "lotus"
        ? "#5C1B3A"
        : visualMode === "sunflower"
          ? "#0B3A53"
          : activeTheme.colors.text,
  } as React.CSSProperties;

  // Preload Song 1 & Song 2 (Howler or YouTube IFrame API) once unlocked
  useEffect(() => {
    if (!data) return;
    let cancelled = false;

    const setupSong = async (
      slot: 1 | 2,
      song: BirthdaySong,
      howlSlot: React.MutableRefObject<Howl | null>,
      ytSlot: React.MutableRefObject<YTPlayerInstance | null>
    ) => {
      if (song.mode === "youtube" && song.youtubeId) {
        try {
          const YT = await loadYouTubeIframeApi();
          if (cancelled) return;
          const player = new YT.Player(`yt-hidden-player-${slot}`, {
            height: "1",
            width: "1",
            videoId: song.youtubeId,
            playerVars: {
              autoplay: 0,
              controls: 0,
              playsinline: 1,
              loop: 1,
              playlist: song.youtubeId,
            },
            events: {
              onReady: (ev) => {
                ev.target.setVolume(0);
              },
              onError: () => {
                // Fallback gently if video embeds disabled
                if (fallbackActiveRef.current === slot) {
                  musicBox.setVolume(songVolume);
                  musicBox.start();
                }
              },
            },
          });
          ytSlot.current = player;
        } catch {
          // Will fall back to musicBox when started
        }
        return;
      }

      const url =
        song.url ||
        (slot === 1 ? "/api/demo-audio" : "/api/demo-audio?variant=lotus");
      const sound = new Howl({
        src: [url],
        format: inferAudioFormats(url),
        html5: true,
        loop: true,
        volume: 0,
        onloaderror: () => {
          if (fallbackActiveRef.current === slot) {
            musicBox.setVolume(songVolume);
            musicBox.start();
          }
        },
        onplayerror: () => {
          fallbackActiveRef.current = slot;
          musicBox.setVolume(songVolume);
          musicBox.start();
          setSongPlaying(true);
        },
      });
      howlSlot.current = sound;
    };

    void setupSong(1, data.song1, howl1Ref, yt1Ref);
    void setupSong(2, data.song2, howl2Ref, yt2Ref);

    return () => {
      cancelled = true;
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      howl1Ref.current?.unload();
      howl2Ref.current?.unload();
      howl1Ref.current = null;
      howl2Ref.current = null;
      try {
        yt1Ref.current?.destroy();
        yt2Ref.current?.destroy();
      } catch {
        // ignore
      }
      yt1Ref.current = null;
      yt2Ref.current = null;
      musicBox.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.slug]);

  const fadeYouTube = (
    player: YTPlayerInstance | null,
    from: number,
    to: number,
    durationMs: number,
    onDone?: () => void
  ) => {
    if (!player) {
      onDone?.();
      return;
    }
    const steps = 12;
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      const ratio = step / steps;
      const vol = Math.round((from + (to - from) * ratio) * 100);
      try {
        player.setVolume(Math.max(0, Math.min(100, vol)));
      } catch {
        // ignore
      }
      if (step >= steps) {
        clearInterval(interval);
        onDone?.();
      }
    }, durationMs / steps);
  };

  const startSlot = (slot: 1 | 2, fadeInMs = 1300) => {
    if (!data) return;
    const song = slot === 1 ? data.song1 : data.song2;
    const howl = slot === 1 ? howl1Ref.current : howl2Ref.current;
    const yt = slot === 1 ? yt1Ref.current : yt2Ref.current;

    setActiveSongSlot(slot);

    if (song.mode === "youtube" && yt) {
      try {
        yt.setVolume(0);
        yt.playVideo();
        fadeYouTube(yt, 0, songVolume, fadeInMs);
        setSongPlaying(true);
        return;
      } catch {
        // fall through to musicBox
      }
    }

    if (howl) {
      fallbackActiveRef.current = null;
      musicBox.stop();
      if (!howl.playing()) {
        howl.volume(0);
        howl.play();
      }
      howl.fade(0, songVolume, fadeInMs);
      setSongPlaying(true);
      return;
    }

    fallbackActiveRef.current = slot;
    musicBox.setVolume(songVolume);
    musicBox.start();
    setSongPlaying(true);
  };

  const stopSlot = (slot: 1 | 2, fadeOutMs = 900) => {
    const howl = slot === 1 ? howl1Ref.current : howl2Ref.current;
    const yt = slot === 1 ? yt1Ref.current : yt2Ref.current;

    if (fallbackActiveRef.current === slot) {
      musicBox.stop();
      fallbackActiveRef.current = null;
    }

    if (howl && howl.playing()) {
      howl.fade(howl.volume(), 0, fadeOutMs);
      setTimeout(() => {
        howl.pause();
      }, fadeOutMs + 50);
    }

    if (yt) {
      fadeYouTube(yt, songVolume, 0, fadeOutMs, () => {
        try {
          yt.pauseVideo();
        } catch {
          // ignore
        }
      });
    }
  };

  const crossfadeToSong2 = () => {
    if (activeSongSlot === 2 && songPlaying) return;
    stopSlot(1, 1000);
    setTimeout(() => {
      startSlot(2, 1300);
    }, 300);
  };

  const toggleActiveSong = () => {
    if (!data) return;
    const slot = activeSongSlot;
    const howl = slot === 1 ? howl1Ref.current : howl2Ref.current;
    const yt = slot === 1 ? yt1Ref.current : yt2Ref.current;
    const song = slot === 1 ? data.song1 : data.song2;

    if (songPlaying) {
      if (fallbackActiveRef.current === slot) musicBox.stop();
      howl?.pause();
      try {
        yt?.pauseVideo();
      } catch {
        // ignore
      }
      setSongPlaying(false);
    } else {
      if (song.mode === "youtube" && yt) {
        try {
          yt.setVolume(Math.round(songVolume * 100));
          yt.playVideo();
          setSongPlaying(true);
          return;
        } catch {
          // fallback
        }
      }
      if (howl) {
        howl.volume(songVolume);
        howl.play();
        setSongPlaying(true);
      } else {
        fallbackActiveRef.current = slot;
        musicBox.setVolume(songVolume);
        musicBox.start();
        setSongPlaying(true);
      }
    }
  };

  const handleVolumeChange = (val: number) => {
    setSongVolume(val);
    musicBox.setVolume(val);
    const howl = activeSongSlot === 1 ? howl1Ref.current : howl2Ref.current;
    const yt = activeSongSlot === 1 ? yt1Ref.current : yt2Ref.current;
    howl?.volume(val);
    try {
      yt?.setVolume(Math.round(val * 100));
    } catch {
      // ignore
    }
  };

  const goToStep = (next: StoryStep) => {
    if (next >= 9) {
      setVisualMode("lotus");
    } else if (next >= 7) {
      setVisualMode("sunflower");
    } else {
      setVisualMode("initial");
    }

    setStoryStep(next);
    setHighestStep((prev) => (next > prev ? next : prev));
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  const handleYesAccepted = () => {
    setVisualMode("sunflower");
    startSlot(1, 1400);
    setTimeout(() => {
      goToStep(7);
    }, prefersReduced ? 200 : 1100);
  };

  const handleEnterLotusSection = () => {
    setVisualMode("lotus");
    crossfadeToSong2();
    goToStep(9);
  };

  const wrapperClass = `${
    activeTheme.isDark && visualMode === "initial" ? "theme-dark" : ""
  } ${
    visualMode === "lotus"
      ? "lotus-theme-bg"
      : visualMode === "sunflower"
        ? "sunflower-theme-bg"
        : "sky-gradient-bg"
  } relative min-h-screen overflow-x-hidden transition-colors duration-700`;

  // STEP 1: Split PIN Lock Screen (directly in admin-chosen theme; no user theme picker)
  if (!data) {
    return (
      <div style={themeCssVars} className={wrapperClass}>
        <LockScreen
          slug={slug}
          onUnlock={(unlocked) => {
            setData(unlocked);
            setStoryStep(2);
            setHighestStep(2);
          }}
        />
      </div>
    );
  }

  const displayedSong = activeSongSlot === 2 ? data.song2 : data.song1;

  return (
    <div style={themeCssVars} className={wrapperClass}>
      {/* Hidden YouTube IFrame Player containers (required by YT IFrame API) */}
      <div className="pointer-events-none fixed -left-[9999px] -top-[9999px] h-px w-px overflow-hidden opacity-0">
        <div id="yt-hidden-player-1" />
        <div id="yt-hidden-player-2" />
      </div>

      <FloatingHearts
        count={24}
        emojis={
          visualMode === "lotus"
            ? ["🩷", "🪷", "💖", "✨"]
            : visualMode === "sunflower"
              ? ["🌻", "💙", "💖", "✨"]
              : ["💙", "💖", "✨", "🎈"]
        }
      />

      {/* Top Navigation Stepper */}
      <header className="sticky top-0 z-30 border-b border-[var(--theme-card)]/80 bg-white/75 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-3 py-2.5">
          <span className="truncate text-xs font-extrabold text-[#0B3A53]">
            🎂 {data.name}
          </span>

          <nav
            aria-label="Birthday flow steps"
            className="flex flex-wrap justify-end gap-1"
          >
            {STORY_LABELS.map((item) => {
              const unlocked = item.step <= highestStep;
              const active = item.step === storyStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => {
                    if (!unlocked) return;
                    if (item.step >= 9 && activeSongSlot !== 2) {
                      crossfadeToSong2();
                    } else if (
                      item.step >= 7 &&
                      item.step < 9 &&
                      activeSongSlot !== 1
                    ) {
                      stopSlot(2, 500);
                      startSlot(1, 800);
                    }
                    goToStep(item.step);
                  }}
                  className={`rounded-full px-2 py-1 text-[10px] font-bold transition sm:text-[11px] ${
                    active
                      ? visualMode === "lotus"
                        ? "bg-[#E84A8A] text-white shadow-sm"
                        : "bg-[#00C8FF] text-white shadow-sm"
                      : unlocked
                        ? "bg-[#E3F8FF] text-[#0B3A53] hover:bg-[#B8EFFF]"
                        : "bg-white/50 text-[#0B3A53]/35"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Top-right Music Player Pill (visible from Step 7 onwards) */}
      {storyStep >= 7 && (
        <MusicPlayerPill
          song={displayedSong}
          isPlaying={songPlaying}
          volume={songVolume}
          onTogglePlay={toggleActiveSong}
          onVolumeChange={handleVolumeChange}
        />
      )}

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={storyStep}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReduced ? 0 : 0.28 }}
          >
            {storyStep === 2 && (
              <SectionStep2Wishes
                data={data}
                onContinue={() => goToStep(3)}
              />
            )}
            {storyStep === 3 && (
              <SectionStep3Cake
                flavours={data.cakeFlavours}
                onContinue={() => goToStep(4)}
              />
            )}
            {storyStep === 4 && (
              <SectionStep4SecondWishes
                data={data}
                onContinue={() => goToStep(5)}
              />
            )}
            {storyStep === 5 && (
              <SectionStep5Flipbook
                photos={data.photos}
                recipientName={data.name}
                onContinue={() => goToStep(6)}
              />
            )}
            {storyStep === 6 && (
              <SectionStep6LoveGame
                senderName={data.senderName}
                onYesAccepted={handleYesAccepted}
              />
            )}
            {storyStep === 7 && (
              <SectionStep7OldLetter
                data={data}
                onContinue={() => goToStep(8)}
              />
            )}
            {storyStep === 8 && (
              <SectionStep8CatsWishes
                recipientName={data.name}
                onContinue={handleEnterLotusSection}
              />
            )}
            {storyStep === 9 && (
              <SectionStep9LotusCollage
                data={data}
                onContinue={() => goToStep(10)}
              />
            )}
            {storyStep === 10 && (
              <SectionStep10Closing
                closingWish={data.closingWish}
                closingFrom={data.closingFrom}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

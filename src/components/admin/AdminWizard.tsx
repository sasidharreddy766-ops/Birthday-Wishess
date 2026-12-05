"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import type { BirthdayDetails } from "@/types/birthday";
import type { ThemeId } from "@/lib/themes";
import {
  extractYouTubeVideoId,
  isSpotifyUrl,
  SPOTIFY_UNSUPPORTED_MESSAGE,
} from "@/lib/youtube";
import { StepThemeSelect } from "./StepThemeSelect";
import { Step1Details } from "./Step1Details";
import { Step2Photos, type DraftPhoto } from "./Step2Photos";
import { StepSongPicker, type DraftSongConfig } from "./StepSongPicker";
import { Step4Letter } from "./Step4Letter";
import { StepMessage2 } from "./StepMessage2";
import { Step5Cake } from "./Step5Cake";
import { StepClosingWish } from "./StepClosingWish";
import { Step6Pin } from "./Step6Pin";
import { Step7Generate } from "./Step7Generate";

const STEP_LABELS = [
  "Theme",
  "Details",
  "Photos",
  "Song 1",
  "Song 2",
  "Letter",
  "Msg 2",
  "Cake",
  "Wish",
  "PIN",
  "Share",
];

const INITIAL_DETAILS: BirthdayDetails = {
  name: "",
  nickname: "",
  dob: "",
  ageTurning: 20,
  relationship: "",
  senderName: "",
};

const INITIAL_SONG_1: DraftSongConfig = {
  mode: "audio",
  title: "Sunflower Lullaby",
  artist: "SkyBloom Music Box",
  audioSource: "/api/demo-audio",
  youtubeInput: "",
};

const INITIAL_SONG_2: DraftSongConfig = {
  mode: "audio",
  title: "Lotus Moonlight",
  artist: "SkyBloom Music Box",
  audioSource: "/api/demo-audio?variant=lotus",
  youtubeInput: "",
};

export function AdminWizard() {
  const prefersReduced = useReducedMotion();
  const [step, setStep] = useState(1);

  const [themeId, setThemeId] = useState<ThemeId>("sky-blue");
  const [details, setDetails] = useState<BirthdayDetails>(INITIAL_DETAILS);
  const [photos, setPhotos] = useState<DraftPhoto[]>([]);
  const [song1, setSong1] = useState<DraftSongConfig>(INITIAL_SONG_1);
  const [song2, setSong2] = useState<DraftSongConfig>(INITIAL_SONG_2);
  const [letterContent, setLetterContent] = useState("");
  const [message2, setMessage2] = useState("");
  const [message2Images, setMessage2Images] = useState<string[]>([]);
  const [cakeFlavours, setCakeFlavours] = useState<[string, string]>([
    "Chocolate",
    "Mango",
  ]);
  const [closingWish, setClosingWish] = useState("Happy Birthday, my love");
  const [closingFrom, setClosingFrom] = useState("");
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedSlug, setGeneratedSlug] = useState<string | null>(null);
  const [storageMode, setStorageMode] = useState<
    "supabase" | "ephemeral-tmp" | "local" | null
  >(null);

  const validateSong = (cfg: DraftSongConfig, label: string): string | null => {
    if (!cfg.title.trim()) {
      return `Please enter a song title for ${label} 🎵`;
    }
    if (isSpotifyUrl(cfg.youtubeInput)) {
      return SPOTIFY_UNSUPPORTED_MESSAGE;
    }
    if (cfg.mode === "youtube") {
      const vid = extractYouTubeVideoId(cfg.youtubeInput);
      if (!vid) {
        return `Please paste a valid YouTube link for ${label} (or switch to MP3 Upload).`;
      }
    }
    return null;
  };

  const validateCurrentStep = (): string | null => {
    if (step === 2) {
      if (
        !details.name.trim() ||
        !details.dob.trim() ||
        !details.relationship.trim() ||
        !details.senderName.trim()
      ) {
        return "Please fill in all required (*) fields before continuing! ✨";
      }
      if (details.ageTurning < 0 || details.ageTurning > 150) {
        return "Please enter a valid age turning (0–150).";
      }
      if (!closingFrom.trim()) {
        setClosingFrom(details.senderName.trim());
      }
    }

    if (step === 3 && photos.length > 12) {
      return "Maximum 12 photos allowed.";
    }

    if (step === 4) return validateSong(song1, "Song 1");
    if (step === 5) return validateSong(song2, "Song 2");

    if (step === 6 && !letterContent.trim()) {
      return "Please write your personal letter before continuing 📜";
    }

    if (step === 7 && !message2.trim()) {
      return "Please write Message 2 for the final collage section 🪷";
    }

    if (
      step === 8 &&
      (!cakeFlavours[0].trim() || !cakeFlavours[1].trim())
    ) {
      return "Please enter both cake flavour options 🍰";
    }

    if (step === 9 && (!closingWish.trim() || !closingFrom.trim())) {
      return "Please enter both the closing wish and your signature name 💖";
    }

    if (step === 10) {
      if (!/^\d{4}$/.test(pin)) {
        return "Please enter a 4-digit PIN using the numeric keypad 🔐";
      }
      if (pin !== confirmPin) {
        return "The two PINs don't match yet — double check both boxes!";
      }
    }

    return null;
  };

  const handleNext = () => {
    const issue = validateCurrentStep();
    if (issue) {
      setError(issue);
      return;
    }
    setError(null);
    setStep((s) => Math.min(11, s + 1));
  };

  const handleBack = () => {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  };

  const serializeSong = (cfg: DraftSongConfig, fallbackUrl: string) => ({
    mode: cfg.mode,
    title: cfg.title.trim(),
    artist: cfg.artist.trim(),
    audioSource: cfg.mode === "audio" ? cfg.audioSource || fallbackUrl : "",
    youtubeId:
      cfg.mode === "youtube"
        ? extractYouTubeVideoId(cfg.youtubeInput) ?? undefined
        : undefined,
  });

  const handleGenerate = async () => {
    setError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/birthdays", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          themeId,
          details,
          photos: photos.map((p) => ({
            id: p.id,
            dataUrl: p.dataUrl,
            line: p.line,
          })),
          song1: serializeSong(song1, "/api/demo-audio"),
          song2: serializeSong(song2, "/api/demo-audio?variant=lotus"),
          letterContent,
          message2,
          message2Images,
          cakeFlavours,
          closingWish,
          closingFrom: closingFrom.trim() || details.senderName.trim(),
          pin,
        }),
      });

      const result = (await response.json()) as {
        slug?: string;
        storageMode?: "supabase" | "ephemeral-tmp" | "local";
        error?: string;
      };

      if (!response.ok || !result.slug) {
        setError(result.error || "Could not create birthday page. Try again.");
        return;
      }

      setStorageMode(result.storageMode ?? null);
      setGeneratedSlug(result.slug);
    } catch {
      setError("Network error while saving your surprise. Please retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setThemeId("sky-blue");
    setDetails(INITIAL_DETAILS);
    setPhotos([]);
    setSong1(INITIAL_SONG_1);
    setSong2(INITIAL_SONG_2);
    setLetterContent("");
    setMessage2("");
    setMessage2Images([]);
    setCakeFlavours(["Chocolate", "Mango"]);
    setClosingWish("Happy Birthday, my love");
    setClosingFrom("");
    setPin("");
    setConfirmPin("");
    setGeneratedSlug(null);
    setStorageMode(null);
    setError(null);
  };

  const progressPercent = (step / 11) * 100;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:py-10">
      <div className="mb-5 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#B8EFFF] bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#0B3A53] transition hover:bg-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Home
        </Link>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#B8EFFF]/75 px-3.5 py-1.5 text-xs font-bold text-[#0B3A53]">
          <Sparkles className="h-3.5 w-3.5 text-[#00C8FF]" />
          Admin Wizard (11 Steps)
        </div>
      </div>

      {/* Progress Bar */}
      <div className="glass-card mb-5 rounded-3xl p-4 sm:p-5">
        <div className="mb-2.5 flex items-center justify-between text-xs font-bold text-[#0B3A53]">
          <span>
            Step {step} of 11: {STEP_LABELS[step - 1]}
          </span>
          <span className="text-[#00C8FF]">{Math.round(progressPercent)}%</span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E3F8FF]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#00C8FF] to-[#5CDBFF]"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: prefersReduced ? 0 : 0.35, ease: "easeOut" }}
          />
        </div>

        <div className="mt-3 flex gap-1 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {STEP_LABELS.map((label, idx) => {
            const num = idx + 1;
            const active = num === step;
            const completed = num < step || Boolean(generatedSlug);
            return (
              <button
                key={label}
                type="button"
                disabled={num > step || Boolean(generatedSlug)}
                onClick={() => {
                  if (num < step && !generatedSlug) {
                    setError(null);
                    setStep(num);
                  }
                }}
                className={`shrink-0 rounded-xl px-2.5 py-1.5 text-[10px] font-bold transition ${
                  active
                    ? "bg-[#00C8FF] text-white shadow-sm"
                    : completed
                      ? "bg-[#8CE5FF]/55 text-[#0B3A53] hover:bg-[#8CE5FF]"
                      : "bg-white/50 text-[#0B3A53]/45"
                }`}
              >
                {num}. {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Step Card */}
      <div className="glass-card rounded-3xl p-5 sm:p-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={step + (generatedSlug ? "-done" : "")}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
            transition={{ duration: prefersReduced ? 0 : 0.22 }}
          >
            {step === 1 && (
              <StepThemeSelect themeId={themeId} onChange={setThemeId} />
            )}
            {step === 2 && (
              <Step1Details details={details} onChange={setDetails} />
            )}
            {step === 3 && (
              <Step2Photos photos={photos} onChange={setPhotos} />
            )}
            {step === 4 && (
              <StepSongPicker
                heading="Song 1: Reading & Background Song 🎵"
                subtitle="Starts automatically with fade-in after the Love Game and plays during the old-paper letter."
                song={song1}
                onChange={setSong1}
              />
            )}
            {step === 5 && (
              <StepSongPicker
                heading="Song 2: Final Lotus Romantic Song 🪷🎶"
                subtitle="Crossfades smoothly in when the final Lotus Collage section blooms."
                song={song2}
                onChange={setSong2}
              />
            )}
            {step === 6 && (
              <Step4Letter
                letterContent={letterContent}
                recipientName={details.name}
                senderName={details.senderName}
                onChange={setLetterContent}
              />
            )}
            {step === 7 && (
              <StepMessage2
                message2={message2}
                message2Images={message2Images}
                onChange={setMessage2}
                onChangeImages={setMessage2Images}
              />
            )}
            {step === 8 && (
              <Step5Cake
                cakeFlavours={cakeFlavours}
                onChange={setCakeFlavours}
              />
            )}
            {step === 9 && (
              <StepClosingWish
                closingWish={closingWish}
                closingFrom={closingFrom || details.senderName}
                onChangeWish={setClosingWish}
                onChangeFrom={setClosingFrom}
              />
            )}
            {step === 10 && (
              <Step6Pin
                pin={pin}
                confirmPin={confirmPin}
                onChangePin={setPin}
                onChangeConfirmPin={setConfirmPin}
              />
            )}
            {step === 11 && (
              <Step7Generate
                slug={generatedSlug}
                storageMode={storageMode}
                recipientName={details.name}
                isSubmitting={isSubmitting}
                onGenerate={() => void handleGenerate()}
                onReset={handleReset}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-2xl border border-rose-200 bg-rose-50/90 px-4 py-3 text-xs font-semibold text-rose-700"
          >
            {error}
          </div>
        )}

        {!generatedSlug && (
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#B8EFFF]/80 pt-5">
            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              disabled={step === 1}
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-[#B8EFFF] bg-white/80 px-4 py-2.5 text-sm font-bold text-[#0B3A53] transition hover:bg-white disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </motion.button>

            {step < 11 && (
              <motion.button
                type="button"
                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={handleNext}
                className="btn-primary inline-flex items-center gap-1.5 rounded-2xl px-6 py-2.5 text-sm font-bold transition"
              >
                Next <ArrowRight className="h-4 w-4" />
              </motion.button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

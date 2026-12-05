"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { KawaiiCat, type CatMood } from "@/components/cats/KawaiiCat";
import { playMeowSfx } from "@/lib/sfx";

interface SectionStep8CatsWishesProps {
  recipientName: string;
  onContinue: () => void;
}

interface CatActor {
  id: number;
  name: string;
  mood: CatMood;
  coat: string;
  accent: string;
  line: string;
  pitch: number;
}

export function SectionStep8CatsWishes({
  recipientName,
  onContinue,
}: SectionStep8CatsWishesProps) {
  const prefersReduced = useReducedMotion();
  const [activeTurn, setActiveTurn] = useState(0);
  const [meowMuted, setMeowMuted] = useState(false);

  const cats: CatActor[] = [
    {
      id: 1,
      name: "Mochi",
      mood: "balloon",
      coat: "#FFF9F2",
      accent: "#8CE5FF",
      line: "Happy...!! 🎈",
      pitch: 1.15,
    },
    {
      id: 2,
      name: "Pudding",
      mood: "cake",
      coat: "#FFEBD2",
      accent: "#FFC93C",
      line: "Birth...!! 🎂",
      pitch: 1.0,
    },
    {
      id: 3,
      name: "Boba",
      mood: "cheering",
      coat: "#F3F6FA",
      accent: "#5CDBFF",
      line: "Day to you!! 🎉",
      pitch: 1.25,
    },
    {
      id: 4,
      name: "Pippin",
      mood: "shy",
      coat: "#FFF2F7",
      accent: "#FF9EBB",
      line: `H-happy birthday, ${recipientName}... 🥹💙`,
      pitch: 1.35,
    },
  ];

  // Auto-advance each cat's speech turn
  useEffect(() => {
    if (activeTurn >= cats.length) return;
    if (!meowMuted && activeTurn > 0) {
      playMeowSfx(cats[activeTurn - 1].pitch);
    }

    const timer = setTimeout(() => {
      setActiveTurn((t) => Math.min(cats.length, t + 1));
    }, 1500);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTurn, meowMuted]);

  const tapCat = (cat: CatActor) => {
    if (!meowMuted) {
      playMeowSfx(cat.pitch);
    }
  };

  return (
    <section className="mx-auto flex min-h-[82vh] w-full max-w-3xl flex-col items-center justify-center px-4 py-10 text-center">
      <div className="glass-card w-full rounded-3xl p-6 sm:p-9">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[#E3F8FF] px-3.5 py-1 text-xs font-bold text-[#0B3A53]">
            🐾 Baby Cats Chorus
          </span>

          <button
            type="button"
            onClick={() => setMeowMuted((m) => !m)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#B8EFFF] bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#0B3A53] hover:bg-white"
          >
            {meowMuted ? (
              <>
                <VolumeX className="h-3.5 w-3.5 text-rose-500" /> Meows Muted
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5 text-[#00C8FF]" /> Soft Meows On
              </>
            )}
          </button>
        </div>

        <h2 className="text-2xl font-extrabold text-[#0B3A53] sm:text-3xl">
          The Kittens Practiced All Week for You! 🐱💙
        </h2>
        <p className="mt-1 text-xs text-[#0B3A53]/70">
          Tap any kitten for an extra little meow!
        </p>

        {/* 4 Baby Cats Grid */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {cats.map((cat, idx) => {
            const spoken = idx < activeTurn;
            const isShy = cat.mood === "shy";

            return (
              <motion.button
                key={cat.id}
                type="button"
                onClick={() => tapCat(cat)}
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                className="relative flex flex-col items-center rounded-3xl border border-[#B8EFFF] bg-white/75 p-3 pt-12 text-center shadow-sm transition hover:bg-white"
              >
                {/* Speech Bubble */}
                <AnimatePresence>
                  {spoken && (
                    <motion.div
                      initial={
                        prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.6, y: 8 }
                      }
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      className="absolute -top-3 z-20 max-w-[140px] rounded-2xl border-2 border-[#00C8FF] bg-white px-2.5 py-1.5 text-[11px] font-extrabold text-[#0B3A53] shadow-md"
                    >
                      {cat.line}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Shy cat hides slightly behind a pastel cushion */}
                <motion.div
                  animate={
                    isShy && spoken && !prefersReduced
                      ? { y: [0, 12, 8] }
                      : undefined
                  }
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <KawaiiCat
                    mood={cat.mood}
                    coatColor={cat.coat}
                    accentColor={cat.accent}
                    size={96}
                    delay={idx * 0.2}
                  />
                  {isShy && (
                    <div className="mx-auto -mt-4 h-5 w-20 rounded-full border-2 border-[#0B3A53]/30 bg-[#FFD6E4] shadow-sm" />
                  )}
                </motion.div>

                <span className="mt-2 text-xs font-bold text-[#0B3A53]/75">
                  {cat.name}
                  {isShy ? " (shy 🫣)" : ""}
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.button
          type="button"
          whileHover={prefersReduced ? undefined : { scale: 1.03 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          onClick={onContinue}
          className="btn-primary mt-8 inline-flex items-center gap-2 rounded-2xl px-8 py-3.5 text-sm font-bold"
        >
          Final Lotus Collage Surprise 🪷
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </section>
  );
}

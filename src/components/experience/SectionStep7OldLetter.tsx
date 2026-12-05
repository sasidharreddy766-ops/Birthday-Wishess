"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { BirthdayUnlockedData } from "@/types/birthday";
import { ROMANTIC_PICKUP_LINES } from "@/lib/pickup-lines";

interface SectionStep7OldLetterProps {
  data: BirthdayUnlockedData;
  onContinue: () => void;
}

export function SectionStep7OldLetter({
  data,
  onContinue,
}: SectionStep7OldLetterProps) {
  const prefersReduced = useReducedMotion();

  const lines = useMemo(() => {
    return data.letterContent.split("\n").map((line) => line.trimEnd());
  }, [data.letterContent]);

  // Pick 4 non-repeating pickup lines for the paper corners
  const cornerQuotes = useMemo(() => {
    const usedInAlbum = new Set(data.photos.map((p) => p.line.trim()));
    const fresh = ROMANTIC_PICKUP_LINES.filter(
      (line) => !usedInAlbum.has(line)
    );
    const pool = fresh.length >= 4 ? fresh : ROMANTIC_PICKUP_LINES;
    return [pool[0], pool[1], pool[2], pool[3]];
  }, [data.photos]);

  return (
    <section className="relative mx-auto flex min-h-[85vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-12">
      {/* Sunflower Frame Border with Sky-Blue Glow */}
      <div className="relative w-full rounded-[2rem] border-4 border-[#FFC93C] bg-gradient-to-br from-[#00C8FF]/25 via-[#FFC93C]/20 to-[#5CDBFF]/30 p-3 shadow-sun sm:p-5">
        {/* 4 Corner Hearts, Sunflowers & Non-repeating Romantic Pickup Lines */}
        <div className="pointer-events-none absolute -left-2 -top-4 z-20 flex max-w-[210px] items-center gap-1 rounded-full border border-[#FFC93C] bg-[#FFF8DC] px-2.5 py-1 text-[10px] font-bold text-[#7A4A1E] shadow-sm sm:text-[11px]">
          <span className="shrink-0">🌻</span>
          <span className="truncate">{cornerQuotes[0]}</span>
        </div>

        <div className="pointer-events-none absolute -right-2 -top-4 z-20 flex max-w-[210px] items-center gap-1 rounded-full border border-[#5CDBFF] bg-[#E3F8FF] px-2.5 py-1 text-[10px] font-bold text-[#0B3A53] shadow-sm sm:text-[11px]">
          <span className="shrink-0">💙</span>
          <span className="truncate">{cornerQuotes[1]}</span>
        </div>

        <div className="pointer-events-none absolute -bottom-3.5 -left-2 z-20 flex max-w-[210px] items-center gap-1 rounded-full border border-[#5CDBFF] bg-[#E3F8FF] px-2.5 py-1 text-[10px] font-bold text-[#0B3A53] shadow-sm sm:text-[11px]">
          <span className="shrink-0">🌻</span>
          <span className="truncate">{cornerQuotes[2]}</span>
        </div>

        <div className="pointer-events-none absolute -bottom-3.5 -right-2 z-20 flex max-w-[210px] items-center gap-1 rounded-full border border-[#FFC93C] bg-[#FFF8DC] px-2.5 py-1 text-[10px] font-bold text-[#7A4A1E] shadow-sm sm:text-[11px]">
          <span className="shrink-0">💖</span>
          <span className="truncate">{cornerQuotes[3]}</span>
        </div>

        {/* Old-Paper Aged Parchment Letter */}
        <motion.article
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="old-paper relative px-6 py-8 sm:px-10 sm:py-11"
        >
          <div className="mb-4 flex items-center justify-between border-b border-[#7A4A1E]/25 pb-2.5 text-xs font-bold uppercase tracking-widest text-[#7A4A1E]/75">
            <span>📜 Personal Birthday Letter</span>
            <span>🌻 💙</span>
          </div>

          <div className="space-y-2.5 font-script text-2xl leading-relaxed text-[#4E2F14] sm:text-[1.7rem]">
            {lines.map((line, idx) =>
              line === "" ? (
                <div key={idx} className="h-3" />
              ) : (
                <motion.p
                  key={idx}
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, x: -8 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: prefersReduced ? 0 : 0.45,
                    delay: prefersReduced ? 0 : Math.min(idx * 0.25, 3.5),
                  }}
                >
                  {line}
                </motion.p>
              )
            )}
          </div>
        </motion.article>
      </div>

      <motion.button
        type="button"
        whileHover={prefersReduced ? undefined : { scale: 1.03 }}
        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
        onClick={onContinue}
        className="btn-primary mt-8 inline-flex items-center gap-2 rounded-2xl px-8 py-3.5 text-sm font-bold"
      >
        See the Baby Cats&apos; Wishes! 🐱🎈
        <ArrowRight className="h-4 w-4" />
      </motion.button>
    </section>
  );
}

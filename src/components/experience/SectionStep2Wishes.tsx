"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Sparkles } from "lucide-react";
import type { BirthdayUnlockedData } from "@/types/birthday";
import { KawaiiCat } from "@/components/cats/KawaiiCat";

interface SectionStep2WishesProps {
  data: BirthdayUnlockedData;
  onContinue: () => void;
}

export function SectionStep2Wishes({
  data,
  onContinue,
}: SectionStep2WishesProps) {
  const prefersReduced = useReducedMotion();
  const fullTitle = `Happy Birthday ${data.name}! 🎂`;
  const [typed, setTyped] = useState(prefersReduced ? fullTitle : "");

  useEffect(() => {
    if (!prefersReduced) {
      confetti({
        particleCount: 95,
        spread: 85,
        origin: { y: 0.6 },
        colors: ["#00C8FF", "#5CDBFF", "#FFC93C", "#FF8FB6", "#FFFFFF"],
      });
    }

    if (prefersReduced) {
      setTyped(fullTitle);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setTyped(fullTitle.slice(0, i));
      if (i >= fullTitle.length) clearInterval(interval);
    }, 55);

    return () => clearInterval(interval);
  }, [fullTitle, prefersReduced]);

  const doneTyping = typed.length >= fullTitle.length;

  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-between px-4 py-10 text-center">
      <div className="my-auto w-full max-w-2xl">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-6 sm:p-10"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--theme-bg)] px-3.5 py-1 text-xs font-bold text-[var(--theme-primary)]">
            <Sparkles className="h-3.5 w-3.5" />
            Turning {data.ageTurning}
            {data.nickname ? ` • "${data.nickname}"` : ""}
          </span>

          <h1 className="mt-4 min-h-[3.5rem] text-3xl font-extrabold leading-tight sm:text-5xl">
            {typed}
            {!doneTyping && (
              <span className="ml-0.5 inline-block h-8 w-1 animate-pulse bg-[var(--theme-primary)] align-middle" />
            )}
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: doneTyping ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="mt-4 space-y-5"
          >
            <p className="font-script text-2xl sm:text-3xl">
              Here&apos;s to the brightest day for my favorite{" "}
              {data.relationship.toLowerCase()} — with love from{" "}
              {data.senderName} 💙
            </p>

            <motion.button
              type="button"
              whileHover={prefersReduced ? undefined : { scale: 1.04 }}
              whileTap={prefersReduced ? undefined : { scale: 0.96 }}
              onClick={onContinue}
              className="btn-primary inline-flex flex-col items-center gap-1 rounded-2xl px-8 py-3.5 text-sm font-bold"
            >
              <span className="inline-flex items-center gap-2">
                <ArrowUp className="h-4 w-4 animate-bounce" />
                Scroll Up to Bake Your Cake! 🍰
              </span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Cheering Cats at Bottom */}
      <div className="mt-6 flex items-end justify-center gap-2 sm:gap-4">
        <KawaiiCat mood="cheering" size={86} delay={0} />
        <KawaiiCat mood="balloon" size={96} delay={0.25} />
        <KawaiiCat mood="cheering" size={86} delay={0.5} />
      </div>
    </section>
  );
}

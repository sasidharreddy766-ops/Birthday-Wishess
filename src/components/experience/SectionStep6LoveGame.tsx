"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { KawaiiCat } from "@/components/cats/KawaiiCat";

interface SectionStep6LoveGameProps {
  senderName: string;
  onYesAccepted: () => void;
}

const NO_LINES = [
  "Are you sure? 🥺",
  "Think again 😭",
  "I made this with love 😢",
  "Pretty please? 🥹",
  "Last chance 😵",
];

export function SectionStep6LoveGame({
  senderName,
  onYesAccepted,
}: SectionStep6LoveGameProps) {
  const prefersReduced = useReducedMotion();
  const [noClicks, setNoClicks] = useState(0);
  const [saidYes, setSaidYes] = useState(false);

  const noScale = Math.max(0.25, 1 - noClicks * 0.16);
  const yesScale = 1 + noClicks * 0.22;
  const noRemoved = noClicks >= 5;

  const line =
    noClicks === 0
      ? `(${senderName} really hopes you say yes! 🐾)`
      : NO_LINES[Math.min(noClicks - 1, NO_LINES.length - 1)];

  const handleYes = () => {
    if (saidYes) return;
    setSaidYes(true);

    if (!prefersReduced) {
      confetti({
        particleCount: 120,
        spread: 95,
        origin: { y: 0.55 },
        colors: ["#FFC93C", "#00C8FF", "#FF5C93", "#5CDBFF", "#FFFFFF"],
      });
    }

    // Trigger sunflower theme + Howler song start immediately inside the user click!
    onYesAccepted();
  };

  return (
    <section className="mx-auto flex min-h-[80vh] w-full max-w-xl flex-col items-center justify-center px-4 py-10 text-center">
      <div className="glass-card relative w-full overflow-hidden rounded-3xl p-7 sm:p-10">
        {/* Heart explosion overlay on YES */}
        <AnimatePresence>
          {saidYes && !prefersReduced && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
            >
              {["💖", "🌻", "💙", "💛", "🫶", "✨", "💖", "🌻"].map((em, i) => {
                const angle = (i / 8) * Math.PI * 2;
                return (
                  <motion.span
                    key={i}
                    initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                    animate={{
                      x: Math.cos(angle) * 150,
                      y: Math.sin(angle) * 130,
                      scale: 1.7,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="absolute text-3xl"
                  >
                    {em}
                  </motion.span>
                );
              })}
            </div>
          )}
        </AnimatePresence>

        <div className="relative z-10 flex flex-col items-center">
          <KawaiiCat
            mood={saidYes ? "cheering" : noClicks >= 3 ? "shy" : "happy"}
            size={112}
          />

          <h2 className="mt-2 text-2xl font-extrabold sm:text-4xl">
            {saidYes ? "Yay!! I knew it! 🌻💙" : "Do you love me? 💙"}
          </h2>

          <motion.p
            key={line}
            initial={prefersReduced ? undefined : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 min-h-[1.5rem] text-sm font-bold opacity-80"
          >
            {saidYes
              ? "Cue the sunflowers & your favorite song... 🎵✨"
              : line}
          </motion.p>

          {!saidYes && (
            <div
              className={`mt-7 flex w-full items-center justify-center gap-4 ${
                noRemoved ? "flex-col" : "flex-wrap"
              }`}
            >
              <motion.button
                type="button"
                onClick={handleYes}
                animate={{
                  scale: noRemoved ? 1 : prefersReduced ? 1 : Math.min(yesScale, 2.0),
                }}
                whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className={`btn-primary rounded-2xl font-extrabold transition ${
                  noRemoved
                    ? "w-full py-8 text-3xl shadow-glow"
                    : "px-8 py-3.5 text-base"
                }`}
              >
                YES! 💙
              </motion.button>

              {!noRemoved && (
                <motion.button
                  type="button"
                  onClick={() => setNoClicks((c) => c + 1)}
                  animate={{ scale: noScale }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="rounded-2xl border border-[var(--theme-card)] bg-white/90 px-6 py-3 text-sm font-bold text-[#0B3A53]/75 shadow-sm hover:bg-white"
                >
                  NO 🥺
                </motion.button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

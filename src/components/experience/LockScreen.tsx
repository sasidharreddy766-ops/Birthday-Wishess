"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Delete, Lock, RotateCcw, Unlock } from "lucide-react";
import type { BirthdayUnlockedData } from "@/types/birthday";
import { KawaiiCat } from "@/components/cats/KawaiiCat";
import { playLockerOpenSfx } from "@/lib/sfx";
import { FloatingHearts } from "./FloatingHearts";

interface LockScreenProps {
  slug: string;
  onUnlock: (data: BirthdayUnlockedData) => void;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function LockScreen({ slug, onUnlock }: LockScreenProps) {
  const prefersReduced = useReducedMotion();
  const [pin, setPin] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [remainingAttempts, setRemainingAttempts] = useState<number | null>(
    null
  );
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [shakeTrigger, setShakeTrigger] = useState(0);
  const [kissBursts, setKissBursts] = useState<number[]>([]);
  const [unlockedBurst, setUnlockedBurst] = useState(false);

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = setInterval(() => {
      setCooldownSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownSeconds]);

  const verifyPin = async (codeToTry: string) => {
    if (cooldownSeconds > 0 || isVerifying || codeToTry.length !== 4) return;
    setErrorMsg(null);
    setIsVerifying(true);

    try {
      const res = await fetch(`/api/birthdays/${slug}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: codeToTry }),
      });

      const payload = (await res.json()) as {
        unlocked?: boolean;
        data?: BirthdayUnlockedData;
        error?: string;
        remainingAttempts?: number;
        retryAfterSeconds?: number;
      };

      if (!res.ok || !payload.unlocked || !payload.data) {
        setErrorMsg(payload.error || "Wrong code, but I still love you 😘");
        if (typeof payload.remainingAttempts === "number") {
          setRemainingAttempts(payload.remainingAttempts);
        }
        if (payload.retryAfterSeconds && payload.retryAfterSeconds > 0) {
          setCooldownSeconds(payload.retryAfterSeconds);
        }
        setPin("");
        setShakeTrigger((p) => p + 1);
        setKissBursts((prev) => [...prev.slice(-3), Date.now()]);
        return;
      }

      playLockerOpenSfx();
      setUnlockedBurst(true);
      setTimeout(() => {
        onUnlock(payload.data!);
      }, prefersReduced ? 100 : 750);
    } catch {
      setErrorMsg("Could not reach the server. Please try again!");
      setPin("");
      setShakeTrigger((p) => p + 1);
    } finally {
      setIsVerifying(false);
    }
  };

  const pressDigit = (digit: string) => {
    if (cooldownSeconds > 0 || isVerifying || unlockedBurst) return;
    if (pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === 4) {
      void verifyPin(next);
    }
  };

  return (
    <div className="sky-gradient-bg relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8">
      <FloatingHearts count={20} />

      {/* Big Kiss & Lip-Print Stickers on Wrong PIN */}
      <AnimatePresence>
        {!prefersReduced &&
          kissBursts.map((burstId) => (
            <div
              key={burstId}
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
            >
              {[
                { em: "💋", x: "14%", y: "78%" },
                { em: "😘", x: "82%", y: "72%" },
                { em: "💋", x: "28%", y: "22%" },
                { em: "😘", x: "72%", y: "20%" },
                { em: "💋", x: "50%", y: "82%" },
                { em: "💖", x: "22%", y: "48%" },
                { em: "😘", x: "86%", y: "45%" },
              ].map((item, idx) => (
                <motion.div
                  key={`${burstId}-${idx}`}
                  style={{ left: item.x, top: item.y }}
                  initial={{ scale: 0.2, opacity: 0, rotate: -20 }}
                  animate={{
                    scale: [0.3, 1.5, 1.2],
                    opacity: [0, 1, 0],
                    y: -90,
                    rotate: idx % 2 === 0 ? 18 : -18,
                  }}
                  transition={{ duration: 1.6, delay: idx * 0.06 }}
                  className="absolute text-4xl sm:text-5xl"
                >
                  {item.em}
                </motion.div>
              ))}
            </div>
          ))}
      </AnimatePresence>

      {/* Light Burst Overlay on Unlock */}
      <AnimatePresence>
        {unlockedBurst && !prefersReduced && (
          <motion.div
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 6, opacity: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="pointer-events-none fixed z-40 h-40 w-40 rounded-full bg-white shadow-[0_0_90px_40px_#FFC93C]"
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full max-w-4xl">
        <div className="glass-card grid grid-cols-1 items-center gap-6 rounded-3xl p-6 sm:p-8 md:grid-cols-2">
          {/* LEFT / TOP: Baby Cats */}
          <div className="flex flex-col items-center justify-center rounded-3xl bg-[var(--theme-bg)]/80 p-5 text-center">
            <div className="flex items-end justify-center gap-1">
              <KawaiiCat mood="peeking" size={88} delay={0.1} />
              <KawaiiCat mood="waving" size={110} delay={0.3} />
              <KawaiiCat mood="happy" size={88} delay={0.5} />
            </div>
            <h1 className="mt-3 text-xl font-extrabold text-[#0B3A53] sm:text-2xl">
              Secret Kitties Guarding Your Gift 🐱
            </h1>
            <p className="mt-1 text-xs text-[#0B3A53]/75 sm:text-sm">
              Enter your 4-digit birthday PIN on the safe to open!
            </p>
          </div>

          {/* RIGHT / BOTTOM: Locker Safe + 4-Digit Keypad */}
          <motion.div
            key={shakeTrigger}
            animate={
              shakeTrigger > 0 && !prefersReduced
                ? { x: [0, -12, 12, -9, 9, -5, 5, 0] }
                : { x: 0 }
            }
            transition={{ duration: 0.45 }}
            className="rounded-3xl border-2 border-[var(--theme-card)] bg-white/90 p-5 text-center text-[#0B3A53] shadow-sm"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--theme-bg)] text-[var(--theme-primary)]">
              {unlockedBurst ? (
                <Unlock className="h-6 w-6 text-[#3FA34D]" />
              ) : (
                <Lock className="h-6 w-6" />
              )}
            </div>

            <p className="text-xs font-bold uppercase tracking-wider opacity-70">
              4-Digit PIN Locker
            </p>

            <div className="my-4 flex justify-center gap-3.5">
              {[0, 1, 2, 3].map((idx) => {
                const filled = idx < pin.length;
                return (
                  <motion.span
                    key={idx}
                    animate={
                      filled && !prefersReduced
                        ? { scale: [1, 1.25, 1] }
                        : undefined
                    }
                    className={`h-4 w-4 rounded-full border-2 transition ${
                      filled
                        ? "border-[var(--theme-primary)] bg-[var(--theme-primary)]"
                        : "border-[var(--theme-card)] bg-[var(--theme-bg)]"
                    }`}
                  />
                );
              })}
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="mb-3 rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600"
              >
                <p>{errorMsg}</p>
                {cooldownSeconds > 0 ? (
                  <p className="mt-0.5">Wait {cooldownSeconds}s ⏳</p>
                ) : (
                  remainingAttempts !== null &&
                  remainingAttempts > 0 && (
                    <p className="mt-0.5 font-normal opacity-80">
                      {remainingAttempts} tries left
                    </p>
                  )
                )}
              </div>
            )}

            <div className="mx-auto grid max-w-[260px] grid-cols-3 gap-2.5">
              {KEYS.map((digit) => (
                <motion.button
                  key={digit}
                  type="button"
                  disabled={cooldownSeconds > 0 || isVerifying}
                  whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                  onClick={() => pressDigit(digit)}
                  className="flex h-12 items-center justify-center rounded-2xl border border-[var(--theme-card)] bg-[var(--theme-bg)]/65 text-lg font-extrabold text-[#0B3A53] transition hover:bg-[var(--theme-card)]/60 disabled:opacity-45"
                >
                  {digit}
                </motion.button>
              ))}

              <motion.button
                type="button"
                disabled={cooldownSeconds > 0 || isVerifying}
                whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                onClick={() => setPin("")}
                aria-label="Clear PIN"
                className="flex h-12 items-center justify-center rounded-2xl border border-[var(--theme-card)] bg-white text-[#0B3A53]/70 hover:bg-[var(--theme-bg)] disabled:opacity-45"
              >
                <RotateCcw className="h-4 w-4" />
              </motion.button>

              <motion.button
                type="button"
                disabled={cooldownSeconds > 0 || isVerifying}
                whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                onClick={() => pressDigit("0")}
                className="flex h-12 items-center justify-center rounded-2xl border border-[var(--theme-card)] bg-[var(--theme-bg)]/65 text-lg font-extrabold text-[#0B3A53] transition hover:bg-[var(--theme-card)]/60 disabled:opacity-45"
              >
                0
              </motion.button>

              <motion.button
                type="button"
                disabled={cooldownSeconds > 0 || isVerifying}
                whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                onClick={() => setPin((p) => p.slice(0, -1))}
                aria-label="Backspace"
                className="flex h-12 items-center justify-center rounded-2xl border border-[var(--theme-card)] bg-white text-[#0B3A53]/70 hover:bg-[var(--theme-bg)] disabled:opacity-45"
              >
                <Delete className="h-4 w-4" />
              </motion.button>
            </div>

            {isVerifying && (
              <p className="mt-3 text-xs font-bold text-[var(--theme-primary)]">
                Checking PIN... ✨
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

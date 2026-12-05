"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { THEME_LIST, type ThemeId } from "@/lib/themes";
import { KawaiiCat } from "@/components/cats/KawaiiCat";

interface ThemePickerProps {
  selectedTheme: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
}

export function ThemePicker({
  selectedTheme,
  onSelectTheme,
}: ThemePickerProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="sky-gradient-bg relative flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="relative z-10 w-full max-w-3xl text-center">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-card)] bg-white/80 px-4 py-1 text-xs font-bold text-[#0B3A53]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--theme-primary)]" />
            Step 0 • Personalize Your Vibe
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Choose your theme 💙
          </h1>
          <p className="mt-1.5 text-sm opacity-75">
            Pick a world below to unlock your birthday surprise!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {THEME_LIST.map((theme, idx) => {
            const isSelected = selectedTheme === theme.id;
            return (
              <motion.button
                key={theme.id}
                type="button"
                initial={
                  prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: prefersReduced ? 0 : idx * 0.1 }}
                whileHover={prefersReduced ? undefined : { y: -6, scale: 1.02 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={() => onSelectTheme(theme.id)}
                style={{
                  backgroundColor: theme.colors.bg,
                  borderColor: isSelected
                    ? theme.colors.primary
                    : theme.colors.card,
                  color: theme.colors.text,
                }}
                className={`relative flex flex-col items-center rounded-3xl border-2 p-5 text-center shadow-glass transition ${
                  isSelected ? "ring-4 ring-[var(--theme-primary)]/30" : ""
                }`}
              >
                {theme.badge && (
                  <span
                    style={{
                      backgroundColor: theme.colors.card,
                      color: theme.colors.text,
                    }}
                    className="mb-2 rounded-full px-3 py-0.5 text-[11px] font-bold"
                  >
                    {theme.badge}
                  </span>
                )}

                {/* Mini animated demo: tiny cat + heart + swatch */}
                <div
                  style={{ backgroundColor: theme.colors.bgSecondary }}
                  className="relative my-2 flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl"
                >
                  <KawaiiCat
                    mood={idx === 0 ? "waving" : idx === 1 ? "happy" : "peeking"}
                    coatColor={theme.colors.catCoat}
                    accentColor={theme.colors.catAccent}
                    outlineColor={theme.isDark ? "#4C1D95" : theme.colors.text}
                    size={84}
                  />
                  <motion.span
                    animate={
                      prefersReduced
                        ? undefined
                        : { scale: [1, 1.25, 1], y: [0, -4, 0] }
                    }
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      delay: idx * 0.3,
                    }}
                    style={{ color: theme.colors.heart }}
                    className="absolute right-3 top-2.5 text-xl"
                  >
                    ♥
                  </motion.span>
                </div>

                {/* Color Palette Dots */}
                <div className="mt-2 flex items-center gap-1.5">
                  {[
                    theme.colors.primary,
                    theme.colors.accent,
                    theme.colors.soft,
                    theme.colors.card,
                  ].map((hex) => (
                    <span
                      key={hex}
                      style={{ backgroundColor: hex }}
                      className="h-3.5 w-3.5 rounded-full border border-white/70 shadow-sm"
                    />
                  ))}
                </div>

                <h2 className="mt-2.5 text-lg font-extrabold">{theme.name}</h2>
                <p className="mt-1 text-xs opacity-75">{theme.tagline}</p>

                <span
                  style={{ backgroundColor: theme.colors.primary }}
                  className="mt-4 inline-block w-full rounded-2xl py-2 text-xs font-bold text-white shadow-sm"
                >
                  Select {theme.name} →
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

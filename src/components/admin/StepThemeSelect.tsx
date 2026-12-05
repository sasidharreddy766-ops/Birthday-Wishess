"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { THEME_LIST, type ThemeId } from "@/lib/themes";
import { KawaiiCat } from "@/components/cats/KawaiiCat";

interface StepThemeSelectProps {
  themeId: ThemeId;
  onChange: (id: ThemeId) => void;
}

export function StepThemeSelect({ themeId, onChange }: StepThemeSelectProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#0B3A53]">
          Choose Starting Theme 🎨
        </h2>
        <p className="text-sm text-[#0B3A53]/70">
          Pick the opening theme for the PIN lock screen &amp; early chapters.
          The experience automatically blooms into Sunflower and Lotus later!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {THEME_LIST.map((theme, idx) => {
          const active = themeId === theme.id;
          return (
            <motion.button
              key={theme.id}
              type="button"
              whileHover={prefersReduced ? undefined : { y: -4, scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              onClick={() => onChange(theme.id)}
              style={{
                backgroundColor: theme.colors.bg,
                borderColor: active ? theme.colors.primary : theme.colors.card,
                color: theme.colors.text,
              }}
              className={`relative flex flex-col items-center rounded-3xl border-2 p-4 text-center shadow-sm transition ${
                active ? "ring-4 ring-[#00C8FF]/30" : ""
              }`}
            >
              <span
                style={{
                  backgroundColor: theme.colors.card,
                  color: theme.colors.text,
                }}
                className="mb-2 rounded-full px-3 py-0.5 text-[10px] font-bold"
              >
                {theme.badge}
              </span>

              <div
                style={{ backgroundColor: theme.colors.bgSecondary }}
                className="relative my-1.5 flex h-24 w-full items-center justify-center overflow-hidden rounded-2xl"
              >
                <KawaiiCat
                  mood={idx === 0 ? "waving" : idx === 1 ? "happy" : "peeking"}
                  coatColor={theme.colors.catCoat}
                  accentColor={theme.colors.catAccent}
                  outlineColor={theme.isDark ? "#4C1D95" : theme.colors.text}
                  size={74}
                />
                <motion.span
                  animate={prefersReduced ? undefined : { scale: [1, 1.25, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  style={{ color: theme.colors.heart }}
                  className="absolute right-2.5 top-2 text-lg"
                >
                  ♥
                </motion.span>
              </div>

              <div className="mt-1.5 flex items-center gap-1">
                {[
                  theme.colors.primary,
                  theme.colors.accent,
                  theme.colors.soft,
                  theme.colors.card,
                ].map((hex) => (
                  <span
                    key={hex}
                    style={{ backgroundColor: hex }}
                    className="h-3 w-3 rounded-full border border-white/80"
                  />
                ))}
              </div>

              <p className="mt-2 text-sm font-extrabold">{theme.name}</p>
              <p className="mt-0.5 text-[11px] opacity-75">{theme.tagline}</p>

              <span
                style={{ backgroundColor: theme.colors.primary }}
                className="mt-3 w-full rounded-xl py-1.5 text-xs font-bold text-white"
              >
                {active ? "Selected ✓" : "Choose"}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

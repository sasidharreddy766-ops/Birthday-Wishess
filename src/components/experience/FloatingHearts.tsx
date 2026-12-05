"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface FloatingHeartsProps {
  count?: number;
  emojis?: string[];
  className?: string;
}

const DEFAULT_EMOJIS = ["💙", "💖", "✨", "🎈"];

export function FloatingHearts({
  count = 24,
  emojis = DEFAULT_EMOJIS,
  className = "",
}: FloatingHeartsProps) {
  const prefersReduced = useReducedMotion();
  const safeCount = Math.min(30, Math.max(12, count));

  // Deterministic pseudo-random layout so hydration matches cleanly
  const items = useMemo(() => {
    return Array.from({ length: safeCount }, (_, i) => {
      const seed = (i * 37 + 13) % 100;
      const seed2 = (i * 53 + 29) % 100;
      return {
        id: i,
        emoji: emojis[i % emojis.length],
        leftPercent: 4 + (seed % 92),
        sizePx: 16 + (seed2 % 18),
        duration: 7 + (seed % 7),
        delay: -((i * 1.1) % 9),
        swayX: (i % 2 === 0 ? 1 : -1) * (14 + (seed2 % 22)),
        opacity: 0.45 + ((seed % 40) / 100),
      };
    });
  }, [safeCount, emojis]);

  if (prefersReduced) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 overflow-hidden ${className}`}
    >
      {items.map((item) => (
        <motion.span
          key={item.id}
          style={{
            left: `${item.leftPercent}%`,
            fontSize: `${item.sizePx}px`,
            willChange: "transform, opacity",
          }}
          className="absolute -bottom-12 select-none"
          initial={{ y: 0, x: 0, opacity: 0 }}
          animate={{
            y: "-115vh",
            x: [0, item.swayX, -item.swayX * 0.6, item.swayX * 0.4, 0],
            opacity: [0, item.opacity, item.opacity, 0],
          }}
          transition={{
            y: {
              duration: item.duration,
              repeat: Infinity,
              delay: item.delay,
              ease: "linear",
            },
            x: {
              duration: item.duration * 0.7,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            },
            opacity: {
              duration: item.duration,
              repeat: Infinity,
              delay: item.delay,
              times: [0, 0.12, 0.85, 1],
            },
          }}
        >
          {item.emoji}
        </motion.span>
      ))}
    </div>
  );
}

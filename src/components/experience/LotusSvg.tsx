"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface LotusSvgProps {
  size?: number;
  delay?: number;
  withStem?: boolean;
  stemHeight?: number;
  className?: string;
}

/**
 * Animated SVG Lotus flower whose petals unfold one by one with a gentle sway.
 * Uses the Lotus theme palette (#FF8FB8, #E84A8A, #FFD6E7, #5FAF7A, #F5C46B).
 */
export function LotusSvg({
  size = 120,
  delay = 0,
  withStem = false,
  stemHeight = 90,
  className = "",
}: LotusSvgProps) {
  const prefersReduced = useReducedMotion();

  const petals = [
    { rot: -52, fill: "#FFD6E7", stroke: "#FF8FB8", d: "M60 88 C32 76, 16 42, 34 26 C46 38, 56 64, 60 88 Z", pDelay: 0.1 },
    { rot: 52, fill: "#FFD6E7", stroke: "#FF8FB8", d: "M60 88 C88 76, 104 42, 86 26 C74 38, 64 64, 60 88 Z", pDelay: 0.15 },
    { rot: -26, fill: "#FF8FB8", stroke: "#E84A8A", d: "M60 88 C36 70, 28 32, 46 16 C56 32, 60 60, 60 88 Z", pDelay: 0.28 },
    { rot: 26, fill: "#FF8FB8", stroke: "#E84A8A", d: "M60 88 C84 70, 92 32, 74 16 C64 32, 60 60, 60 88 Z", pDelay: 0.34 },
    { rot: 0, fill: "#E84A8A", stroke: "#C93272", d: "M60 88 C42 64, 42 26, 60 10 C78 26, 78 64, 60 88 Z", pDelay: 0.48 },
  ];

  return (
    <motion.div
      style={{ transformOrigin: "bottom center" }}
      animate={prefersReduced ? undefined : { rotate: [-2.2, 2.2, -2.2] }}
      transition={{ duration: 4.2, delay, repeat: Infinity, ease: "easeInOut" }}
      className={`inline-flex flex-col items-center ${className}`}
    >
      <svg
        width={size}
        height={size * 0.85}
        viewBox="0 0 120 102"
        className="z-10 overflow-visible drop-shadow-[0_6px_16px_rgba(232,74,138,0.28)]"
        aria-hidden="true"
      >
        {/* Lily Pad Base */}
        <ellipse
          cx="60"
          cy="89"
          rx="44"
          ry="9"
          fill="#5FAF7A"
          opacity="0.85"
        />

        {/* Petals unfolding one by one */}
        {petals.map((p, idx) => (
          <motion.path
            key={idx}
            d={p.d}
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth="1.5"
            style={{ transformOrigin: "60px 88px" }}
            initial={
              prefersReduced
                ? { scale: 1, opacity: 1 }
                : { scale: 0.25, opacity: 0 }
            }
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: prefersReduced ? 0 : 0.7,
              delay: prefersReduced ? 0 : delay + p.pDelay,
              type: "spring",
              stiffness: 160,
              damping: 14,
            }}
          />
        ))}

        {/* Golden Lotus Heart Center */}
        <motion.ellipse
          cx="60"
          cy="66"
          rx="10"
          ry="7"
          fill="#F5C46B"
          initial={prefersReduced ? { scale: 1 } : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: prefersReduced ? 0 : delay + 0.55 }}
        />
      </svg>

      {withStem && (
        <motion.svg
          width="46"
          height={stemHeight}
          viewBox={`0 0 46 ${stemHeight}`}
          style={{ transformOrigin: "bottom center" }}
          initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: prefersReduced ? 0 : 0.8, delay }}
          className="-mt-3"
          aria-hidden="true"
        >
          <path
            d={`M23 0 Q20 ${stemHeight * 0.5} 23 ${stemHeight}`}
            stroke="#5FAF7A"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
        </motion.svg>
      )}
    </motion.div>
  );
}

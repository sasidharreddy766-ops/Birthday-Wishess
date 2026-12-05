"use client";

import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import { motion, useReducedMotion } from "framer-motion";
import { HuggingKittens } from "@/components/cats/KawaiiCat";
import { LotusSvg } from "./LotusSvg";

interface SectionStep10ClosingProps {
  closingWish: string;
  closingFrom: string;
}

function MiniSunflower({
  size = 95,
  stemH = 95,
  delay = 0,
  reduced = false,
}: {
  size?: number;
  stemH?: number;
  delay?: number;
  reduced?: boolean;
}) {
  const petals = Array.from({ length: 14 }, (_, i) => i * (360 / 14));
  return (
    <motion.div
      style={{ transformOrigin: "bottom center" }}
      animate={reduced ? undefined : { rotate: [-2.5, 2.5, -2.5] }}
      transition={{ duration: 4.1, delay, repeat: Infinity, ease: "easeInOut" }}
      className="inline-flex flex-col items-center"
    >
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        initial={reduced ? { scale: 1 } : { scale: 0.15 }}
        animate={{ scale: 1 }}
        transition={{ delay: reduced ? 0 : delay + 0.3, type: "spring" }}
        className="z-10 -mb-4 drop-shadow-[0_6px_14px_rgba(255,201,60,0.45)]"
        aria-hidden="true"
      >
        {petals.map((a, idx) => (
          <ellipse
            key={a}
            cx="60"
            cy="22"
            rx="10"
            ry="22"
            fill={idx % 2 === 0 ? "#FFC93C" : "#FFD966"}
            stroke="#E5A91A"
            strokeWidth="1"
            transform={`rotate(${a} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="23" fill="#7A4A1E" />
      </motion.svg>
      <svg width="46" height={stemH} viewBox={`0 0 46 ${stemH}`} aria-hidden="true">
        <path
          d={`M23 0 Q20 ${stemH * 0.5} 23 ${stemH}`}
          stroke="#3FA34D"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}

export function SectionStep10Closing({
  closingWish,
  closingFrom,
}: SectionStep10ClosingProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setTimeout(() => {
      confetti({
        particleCount: 110,
        spread: 95,
        origin: { y: 0.58 },
        colors: ["#FF8FB8", "#E84A8A", "#FFC93C", "#F5C46B", "#FFFFFF"],
      });
    }, 400);
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-between overflow-hidden px-4 pt-10 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF8FB8]/35 blur-3xl sm:h-[440px] sm:w-[440px]"
      />

      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 mx-auto mt-6 w-full max-w-xl rounded-3xl border-2 border-[#FFD6E7] bg-[#FFF4F8]/90 p-7 shadow-[0_20px_50px_rgba(232,74,138,0.24)] backdrop-blur-md sm:p-10"
      >
        <HuggingKittens size={175} />

        <h1 className="mt-3 text-3xl font-extrabold leading-tight text-[#E84A8A] drop-shadow-[0_0_24px_rgba(255,143,184,0.6)] sm:text-5xl">
          {closingWish} 💖
        </h1>

        <motion.p
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: prefersReduced ? 0 : 0.7 }}
          className="mt-4 font-script text-3xl text-[#5C1B3A]"
        >
          From {closingFrom} 🪷
        </motion.p>
      </motion.div>

      {/* Bed of Little Hearts + Bouquet of Big Sunflowers & Lotus Flowers */}
      <div className="relative z-10 mt-8 flex flex-col items-center">
        <div className="flex items-end justify-center -space-x-3 sm:space-x-1">
          <LotusSvg size={94} delay={0.1} withStem stemHeight={78} />
          <MiniSunflower size={94} stemH={95} delay={0.25} reduced={Boolean(prefersReduced)} />
          <LotusSvg size={115} delay={0.4} withStem stemHeight={105} />
          <MiniSunflower size={96} stemH={92} delay={0.55} reduced={Boolean(prefersReduced)} />
          <LotusSvg size={94} delay={0.7} withStem stemHeight={78} />
        </div>

        <div className="-mt-4 mb-2 flex flex-wrap justify-center gap-1.5 rounded-full border-2 border-white bg-[#FFD6E7]/90 px-5 py-1.5 text-sm shadow-md">
          <span>💖</span>
          <span>🪷</span>
          <span>💛</span>
          <span>💙</span>
          <span>💖</span>
          <span>🌻</span>
          <span>🩷</span>
        </div>
      </div>
    </section>
  );
}

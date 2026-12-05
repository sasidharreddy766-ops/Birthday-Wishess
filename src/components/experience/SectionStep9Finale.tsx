"use client";

import React, { useEffect } from "react";
import confetti from "canvas-confetti";
import { motion, useReducedMotion } from "framer-motion";

interface SectionStep9FinaleProps {
  recipientName: string;
  senderName: string;
}

interface BouquetFlower {
  id: number;
  height: number;
  headSize: number;
  delay: number;
  swayDeg: number;
  tiltDeg: number;
}

const BOUQUET: BouquetFlower[] = [
  { id: 1, height: 145, headSize: 78, delay: 0.1, swayDeg: 2.2, tiltDeg: -12 },
  { id: 2, height: 205, headSize: 96, delay: 0.35, swayDeg: -2.4, tiltDeg: -6 },
  { id: 3, height: 255, headSize: 118, delay: 0.6, swayDeg: 2.6, tiltDeg: 0 },
  { id: 4, height: 210, headSize: 98, delay: 0.85, swayDeg: -2.1, tiltDeg: 6 },
  { id: 5, height: 150, headSize: 80, delay: 1.1, swayDeg: 2.5, tiltDeg: 12 },
];

function SunflowerStem({
  flower,
  reduced,
}: {
  flower: BouquetFlower;
  reduced: boolean;
}) {
  const petals = Array.from({ length: 14 }, (_, i) => i * (360 / 14));

  return (
    <motion.div
      style={{
        transformOrigin: "bottom center",
        rotate: flower.tiltDeg,
      }}
      initial={reduced ? { opacity: 1 } : { y: 120, opacity: 0 }}
      animate={{
        y: 0,
        opacity: 1,
        rotate: reduced
          ? flower.tiltDeg
          : [
              flower.tiltDeg - flower.swayDeg,
              flower.tiltDeg + flower.swayDeg,
              flower.tiltDeg - flower.swayDeg,
            ],
      }}
      transition={{
        y: { duration: 1.0, delay: flower.delay, ease: "easeOut" },
        opacity: { duration: 0.6, delay: flower.delay },
        rotate: {
          duration: 4.0,
          delay: flower.delay + 0.9,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      className="relative flex flex-col items-center"
    >
      <motion.svg
        width={flower.headSize}
        height={flower.headSize}
        viewBox="0 0 120 120"
        initial={reduced ? { scale: 1, rotate: 0 } : { scale: 0.1, rotate: -40 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          duration: reduced ? 0 : 0.9,
          delay: reduced ? 0 : flower.delay + 0.45,
          type: "spring",
          stiffness: 170,
          damping: 14,
        }}
        className="z-10 -mb-4 drop-shadow-[0_6px_14px_rgba(255,201,60,0.5)]"
      >
        {petals.map((angle, idx) => (
          <ellipse
            key={angle}
            cx="60"
            cy="22"
            rx="10"
            ry="23"
            fill={idx % 2 === 0 ? "#FFC93C" : "#FFD966"}
            stroke="#E5A91A"
            strokeWidth="1"
            transform={`rotate(${angle} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="24" fill="#7A4A1E" />
        <circle
          cx="60"
          cy="60"
          r="19"
          fill="none"
          stroke="#9A622E"
          strokeWidth="2.5"
          strokeDasharray="3 4"
        />
        <circle cx="53" cy="54" r="2.2" fill="#FFC93C" opacity="0.7" />
        <circle cx="66" cy="56" r="2" fill="#FFC93C" opacity="0.7" />
        <circle cx="60" cy="67" r="2.2" fill="#FFC93C" opacity="0.7" />
      </motion.svg>

      <motion.svg
        width="68"
        height={flower.height}
        viewBox={`0 0 68 ${flower.height}`}
        style={{ transformOrigin: "bottom center" }}
        initial={reduced ? { scaleY: 1 } : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{
          duration: reduced ? 0 : 0.85,
          delay: reduced ? 0 : flower.delay,
          ease: "easeOut",
        }}
      >
        <path
          d={`M34 0 Q32 ${flower.height * 0.5} 34 ${flower.height}`}
          stroke="#3FA34D"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <motion.path
          d={`M33 ${flower.height * 0.45} C12 ${flower.height * 0.35}, 6 ${flower.height * 0.55}, 32 ${flower.height * 0.56} Z`}
          fill="#3FA34D"
          initial={reduced ? { scale: 1 } : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: reduced ? 0 : flower.delay + 0.4,
            duration: 0.45,
          }}
        />
        <motion.path
          d={`M35 ${flower.height * 0.62} C56 ${flower.height * 0.52}, 62 ${flower.height * 0.72}, 36 ${flower.height * 0.73} Z`}
          fill="#3FA34D"
          initial={reduced ? { scale: 1 } : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: reduced ? 0 : flower.delay + 0.55,
            duration: 0.45,
          }}
        />
      </motion.svg>
    </motion.div>
  );
}

export function SectionStep9Finale({
  recipientName,
  senderName,
}: SectionStep9FinaleProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const t = setTimeout(() => {
      confetti({
        particleCount: 85,
        spread: 85,
        origin: { y: 0.65 },
        colors: ["#FFC93C", "#3FA34D", "#00C8FF", "#FFFFFF"],
      });
    }, 750);
    return () => clearTimeout(t);
  }, [prefersReduced]);

  return (
    <section className="relative flex min-h-[88vh] flex-col items-center justify-between overflow-hidden px-4 pt-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFC93C]/35 blur-3xl sm:h-[420px] sm:w-[420px]"
      />

      {/* Floating Sparkles & Hearts */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {[
            { em: "💙", top: "16%", left: "12%", dur: 5.2 },
            { em: "✨", top: "22%", left: "82%", dur: 4.5 },
            { em: "💛", top: "36%", left: "78%", dur: 5.8 },
            { em: "✨", top: "44%", left: "16%", dur: 4.9 },
            { em: "💖", top: "14%", left: "50%", dur: 6.1 },
          ].map((sp, idx) => (
            <motion.span
              key={idx}
              style={{ top: sp.top, left: sp.left }}
              animate={{ y: [0, -18, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: sp.dur, repeat: Infinity }}
              className="absolute select-none text-2xl sm:text-3xl"
            >
              {sp.em}
            </motion.span>
          ))}
        </div>
      )}

      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: prefersReduced ? 0 : 0.35 }}
        className="glass-card relative z-20 mx-auto mt-10 w-full max-w-xl rounded-3xl p-7 text-center shadow-sun sm:p-10"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC93C]/35 px-4 py-1 text-xs font-bold text-[#7A4A1E]">
          🌻 Sunflower Bouquet Finale
        </span>

        <h2 className="mt-3 text-2xl font-extrabold leading-snug text-[#0B3A53] sm:text-4xl">
          Stay bright like a sunflower, {recipientName} 🌻💙 Happy Birthday!
        </h2>

        <p className="mt-3 font-script text-2xl text-[#0B3A53]/85">
          Forever cheering for you, {senderName} 💙
        </p>
      </motion.div>

      {/* Bouquet of Sunflowers + Bouquet Ribbon */}
      <div className="relative z-10 mt-6 flex flex-col items-center">
        <div className="flex items-end justify-center -space-x-4 sm:space-x-0">
          {BOUQUET.map((flower) => (
            <SunflowerStem
              key={flower.id}
              flower={flower}
              reduced={Boolean(prefersReduced)}
            />
          ))}
        </div>
        <div className="-mt-6 mb-2 rounded-full border-2 border-white bg-gradient-to-r from-[#00C8FF] to-[#5CDBFF] px-6 py-1.5 text-xs font-extrabold text-white shadow-md">
          🎀 For {recipientName} 🎀
        </div>
      </div>
    </section>
  );
}

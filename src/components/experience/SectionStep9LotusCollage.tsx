"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import type { BirthdayUnlockedData } from "@/types/birthday";
import { LotusSvg } from "./LotusSvg";

interface SectionStep9LotusCollageProps {
  data: BirthdayUnlockedData;
  onContinue: () => void;
}

const SCRAPBOOK_ROTATIONS = [-4, 3, -2.5, 4, -3.5, 2.5, -2, 3.5, -3, 2, -4, 3];

export function SectionStep9LotusCollage({
  data,
  onContinue,
}: SectionStep9LotusCollageProps) {
  const prefersReduced = useReducedMotion();

  const message2Lines = useMemo(() => {
    return data.message2
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
  }, [data.message2]);

  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-between overflow-hidden px-4 py-12">
      {/* Falling Lotus Petals */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <motion.span
              key={i}
              style={{ left: `${6 + ((i * 19) % 88)}%`, top: -30 }}
              animate={{
                y: "105vh",
                x: [0, i % 2 === 0 ? 28 : -28, 0],
                rotate: [0, 180, 360],
                opacity: [0, 0.85, 0.85, 0],
              }}
              transition={{
                duration: 8 + (i % 4) * 1.5,
                delay: i * 0.7,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute select-none text-lg"
            >
              {i % 2 === 0 ? "🪷" : "🌸"}
            </motion.span>
          ))}
        </div>
      )}

      {/* Corner Blooming Lotus Flowers */}
      <div className="pointer-events-none fixed bottom-6 left-2 z-10 opacity-90 sm:left-6">
        <LotusSvg size={95} delay={0.1} />
      </div>
      <div className="pointer-events-none fixed bottom-6 right-2 z-10 opacity-90 sm:right-6">
        <LotusSvg size={95} delay={0.35} />
      </div>

      {/* Calm Water Ripple at Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-0 h-16 overflow-hidden opacity-60"
      >
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="h-full w-full">
          <path
            d="M0 45 Q150 20 300 45 T600 45 T900 45 T1200 45 L1200 100 L0 100 Z"
            fill="#FFD6E7"
          />
          <path
            d="M0 62 Q180 42 360 62 T720 62 T1080 62 T1200 62 L1200 100 L0 100 Z"
            fill="#FF8FB8"
            opacity="0.35"
          />
        </svg>
      </div>

      <div className="relative z-20 mx-auto w-full max-w-4xl space-y-8 text-center">
        <div>
          <span className="inline-block rounded-full border border-[#FF8FB8] bg-[#FFF4F8]/90 px-4 py-1 text-xs font-bold text-[#E84A8A]">
            🪷 Our Forever Collage
          </span>
          <h2 className="mt-2.5 text-2xl font-extrabold text-[#5C1B3A] sm:text-4xl">
            Every Memory Blooms With You, {data.name} 💖
          </h2>
        </div>

        {/* Center Photo Collage with Glowing Lotus Behind */}
        <div className="relative mx-auto max-w-3xl rounded-[2rem] border-2 border-[#FF8FB8]/70 bg-[#FFF4F8]/75 p-4 shadow-[0_18px_45px_rgba(232,74,138,0.2)] backdrop-blur-md sm:p-6">
          {/* Glowing Lotus Behind Collage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"
          >
            <LotusSvg size={280} delay={0.2} />
          </div>

          {data.photos.length === 0 ? (
            <div className="relative z-10 py-10 text-center">
              <LotusSvg size={130} />
              <p className="mt-3 font-script text-2xl text-[#5C1B3A]">
                Blooming memories forever 🪷
              </p>
            </div>
          ) : (
            <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {data.photos.map((photo, idx) => {
                const rot = SCRAPBOOK_ROTATIONS[idx % SCRAPBOOK_ROTATIONS.length];
                return (
                  <motion.div
                    key={photo.id}
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.78, rotate: rot }
                    }
                    whileInView={{ opacity: 1, scale: 1, rotate: rot }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: prefersReduced ? 0 : 0.45,
                      delay: prefersReduced ? 0 : (idx % 4) * 0.08,
                    }}
                    whileHover={
                      prefersReduced ? undefined : { scale: 1.06, rotate: 0 }
                    }
                    className="rounded-2xl border-2 border-white bg-white p-1.5 shadow-md"
                  >
                    <div className="aspect-square overflow-hidden rounded-xl bg-[#FFD6E7]/40">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.url}
                        alt={photo.line || `Collage photo ${idx + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* MESSAGE 2 + Special Message 2 Image(s) Below Collage */}
        <div className="mx-auto max-w-2xl space-y-5 rounded-3xl border-2 border-[#FFD6E7] bg-[#FFF4F8]/90 p-6 text-left shadow-md sm:p-8">
          {Array.isArray(data.message2Images) && data.message2Images.length > 0 && (
            <div
              className={`grid gap-3 ${
                data.message2Images.length === 1
                  ? "mx-auto max-w-xs grid-cols-1"
                  : "grid-cols-2"
              }`}
            >
              {data.message2Images.map((imgUrl, idx) => (
                <motion.div
                  key={idx}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.9 }
                  }
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: prefersReduced ? 0 : 0.45 }}
                  className="overflow-hidden rounded-2xl border-2 border-[#FF8FB8] bg-white p-1.5 shadow-md"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgUrl}
                    alt={`Special memory ${idx + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                </motion.div>
              ))}
            </div>
          )}

          <div className="space-y-3 font-script text-2xl leading-relaxed text-[#5C1B3A] sm:text-3xl">
            {message2Lines.map((line, idx) => (
              <motion.p
                key={idx}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: prefersReduced ? 0 : 0.45,
                  delay: prefersReduced ? 0 : idx * 0.25,
                }}
                className="flex items-start gap-2.5"
              >
                <span className="mt-1 shrink-0 text-lg">
                  {idx % 2 === 0 ? "💖" : "🪷"}
                </span>
                <span>{line}</span>
              </motion.p>
            ))}
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={prefersReduced ? undefined : { scale: 1.04 }}
          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          onClick={onContinue}
          style={{
            background: "linear-gradient(135deg, #E84A8A 0%, #FF8FB8 100%)",
            boxShadow: "0 10px 26px -4px rgba(232, 74, 138, 0.45)",
          }}
          className="inline-flex items-center gap-2 rounded-2xl px-8 py-4 text-sm font-bold text-white"
        >
          One Last Closing Wish 💖
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
}

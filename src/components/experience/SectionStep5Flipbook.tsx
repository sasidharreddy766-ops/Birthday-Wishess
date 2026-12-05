"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { BirthdayPhoto } from "@/types/birthday";
import { KawaiiCat } from "@/components/cats/KawaiiCat";

interface SectionStep5FlipbookProps {
  photos: BirthdayPhoto[];
  recipientName: string;
  onContinue: () => void;
}

export function SectionStep5Flipbook({
  photos,
  recipientName,
  onContinue,
}: SectionStep5FlipbookProps) {
  const prefersReduced = useReducedMotion();
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const total = photos.length;
  const currentPhoto = photos[pageIndex];

  const turnPage = (dir: 1 | -1) => {
    if (total <= 1) return;
    setDirection(dir);
    setPageIndex((prev) => (prev + dir + total) % total);
  };

  return (
    <section className="mx-auto flex min-h-[82vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-10">
      <div className="mb-6 text-center">
        <span className="inline-block rounded-full bg-[var(--theme-card)]/75 px-3.5 py-1 text-xs font-bold text-[#0B3A53]">
          📖 Our Memory Flipbook
        </span>
        <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
          Pages of {recipientName} 💙
        </h2>
        <p className="mt-1 text-xs opacity-75 sm:text-sm">
          Swipe, drag, or tap Next to turn each page!
        </p>
      </div>

      {total === 0 ? (
        <div className="glass-card w-full max-w-md rounded-3xl p-8 text-center">
          <p className="text-4xl">📖</p>
          <p className="mt-3 text-sm font-semibold opacity-80">
            No photos were added to this flipbook yet — let&apos;s jump to the
            next surprise!
          </p>
        </div>
      ) : (
        <div className="relative w-full max-w-lg">
          {/* Small Kawaii Cat peeking from top-right corner of the book */}
          <div className="pointer-events-none absolute -right-2 -top-12 z-20 sm:-right-6 sm:-top-14">
            <KawaiiCat mood="peeking" size={82} />
          </div>

          {/* Book Cover Spine Frame */}
          <div className="perspective-1200 relative rounded-3xl border-4 border-[var(--theme-card)] bg-white/60 p-3 shadow-2xl sm:p-4">
            {/* Spine crease decoration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-3 left-3 w-3 rounded-l-2xl bg-gradient-to-r from-[#0B3A53]/15 to-transparent"
            />

            <div className="relative min-h-[400px] overflow-hidden rounded-2xl bg-[#FFFDF8] shadow-inner sm:min-h-[440px]">
              <AnimatePresence initial={false} mode="wait" custom={direction}>
                <motion.div
                  key={currentPhoto.id}
                  custom={direction}
                  drag={prefersReduced || total <= 1 ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -55) turnPage(1);
                    else if (info.offset.x > 55) turnPage(-1);
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin:
                      direction === 1 ? "left center" : "right center",
                  }}
                  variants={
                    prefersReduced
                      ? {
                          enter: { opacity: 0 },
                          center: { opacity: 1 },
                          exit: { opacity: 0 },
                        }
                      : {
                          enter: (dir: 1 | -1) => ({
                            rotateY: dir === 1 ? 82 : -82,
                            opacity: 0.4,
                            scale: 0.96,
                          }),
                          center: {
                            rotateY: 0,
                            opacity: 1,
                            scale: 1,
                          },
                          exit: (dir: 1 | -1) => ({
                            rotateY: dir === 1 ? -82 : 82,
                            opacity: 0.35,
                            scale: 0.96,
                          }),
                        }
                  }
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: prefersReduced ? 0.15 : 0.48,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex h-full cursor-grab flex-col justify-between p-4 active:cursor-grabbing sm:p-5"
                >
                  {/* Photo Page */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#B8EFFF] bg-[#E3F8FF]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={currentPhoto.url}
                      alt={currentPhoto.line || `Memory page ${pageIndex + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-xs shadow">
                      💖
                    </span>
                  </div>

                  {/* Greeting / Cute Pickup Line */}
                  <div className="mt-4 flex flex-col items-center text-center">
                    <p className="font-script text-2xl leading-snug text-[#0B3A53] sm:text-3xl">
                      {currentPhoto.line}
                    </p>
                    <div className="mt-2 flex items-center gap-1.5 text-xs font-bold text-[#0B3A53]/55">
                      <span>💙</span>
                      <span>
                        Page {pageIndex + 1} of {total}
                      </span>
                      <span>💙</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Flipbook Navigation Controls */}
          {total > 1 && (
            <div className="mt-4 flex items-center justify-between gap-3">
              <motion.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                onClick={() => turnPage(-1)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[var(--theme-card)] bg-white/90 px-4 py-2.5 text-xs font-bold text-[#0B3A53] shadow-sm hover:bg-white"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </motion.button>

              <div className="flex gap-1">
                {photos.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Go to page ${idx + 1}`}
                    onClick={() => {
                      setDirection(idx >= pageIndex ? 1 : -1);
                      setPageIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all ${
                      idx === pageIndex
                        ? "w-5 bg-[var(--theme-primary)]"
                        : "w-2 bg-white/75"
                    }`}
                  />
                ))}
              </div>

              <motion.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                onClick={() => turnPage(1)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-[var(--theme-card)] bg-white/90 px-4 py-2.5 text-xs font-bold text-[#0B3A53] shadow-sm hover:bg-white"
              >
                Next <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>
          )}
        </div>
      )}

      <motion.button
        type="button"
        whileHover={prefersReduced ? undefined : { scale: 1.03 }}
        whileTap={prefersReduced ? undefined : { scale: 0.97 }}
        onClick={onContinue}
        className="btn-primary mt-8 inline-flex items-center gap-2 rounded-2xl px-8 py-3.5 text-sm font-bold"
      >
        One Important Question... 💙
        <ArrowRight className="h-4 w-4" />
      </motion.button>
    </section>
  );
}

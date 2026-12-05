"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import type { BirthdayUnlockedData } from "@/types/birthday";

interface SectionStep4SecondWishesProps {
  data: BirthdayUnlockedData;
  onContinue: () => void;
}

export function SectionStep4SecondWishes({
  data,
  onContinue,
}: SectionStep4SecondWishesProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="mx-auto flex min-h-[78vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-10 text-center">
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card w-full rounded-3xl p-7 sm:p-10"
      >
        <div className="mb-3 select-none text-4xl">💖✨</div>

        <p className="font-script text-3xl leading-relaxed sm:text-4xl">
          &ldquo;May every day of age {data.ageTurning} wrap you in laughter,
          warm hugs, and moments you never want to forget, {data.name}!&rdquo;
        </p>

        <p className="mt-4 text-sm font-semibold opacity-75">
          Ready to flip through our favorite memories together?
        </p>

        <motion.button
          type="button"
          whileHover={prefersReduced ? undefined : { scale: 1.04 }}
          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          onClick={onContinue}
          className="btn-primary mt-6 inline-flex items-center gap-2 rounded-2xl px-8 py-3.5 text-sm font-bold"
        >
          Open Photo Flipbook 📖
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </motion.button>
      </motion.div>
    </section>
  );
}

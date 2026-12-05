"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { KawaiiCat } from "@/components/cats/KawaiiCat";

interface SectionStep3CakeProps {
  flavours: [string, string];
  onContinue: () => void;
}

function isChocolateFlavour(name: string, index: number): boolean {
  const lower = name.toLowerCase();
  if (lower.includes("choc")) return true;
  if (lower.includes("mango") || lower.includes("straw") || lower.includes("vanilla"))
    return false;
  return index === 0;
}

export function SectionStep3Cake({
  flavours,
  onContinue,
}: SectionStep3CakeProps) {
  const prefersReduced = useReducedMotion();
  const [chosenIndex, setChosenIndex] = useState<number | null>(null);
  const [buildStep, setBuildStep] = useState(0); // 1: layers, 2: ganache/glaze drip, 3: toppings, 4: candles ready
  const [litCandles, setLitCandles] = useState<boolean[]>([
    true,
    true,
    true,
    true,
  ]);
  const [puffs, setPuffs] = useState<boolean[]>([false, false, false, false]);

  const allBlownOut = litCandles.every((lit) => !lit);

  useEffect(() => {
    if (chosenIndex === null) return;
    if (prefersReduced) {
      setBuildStep(4);
      return;
    }

    setBuildStep(1);
    const t2 = setTimeout(() => setBuildStep(2), 700);
    const t3 = setTimeout(() => setBuildStep(3), 1400);
    const t4 = setTimeout(() => setBuildStep(4), 2100);

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [chosenIndex, prefersReduced]);

  useEffect(() => {
    if (chosenIndex !== null && allBlownOut && !prefersReduced) {
      confetti({
        particleCount: 110,
        spread: 90,
        origin: { y: 0.6 },
        colors: ["#FFC93C", "#00C8FF", "#FF8FB8", "#FFFFFF"],
      });
    }
  }, [allBlownOut, chosenIndex, prefersReduced]);

  const blowCandle = (idx: number) => {
    if (buildStep < 4 || !litCandles[idx]) return;
    setLitCandles((prev) => prev.map((v, i) => (i === idx ? false : v)));
    setPuffs((prev) => prev.map((v, i) => (i === idx ? true : v)));
    setTimeout(() => {
      setPuffs((prev) => prev.map((v, i) => (i === idx ? false : v)));
    }, 850);
  };

  const chosenName =
    chosenIndex !== null ? flavours[chosenIndex] : flavours[0];
  const isChoc = isChocolateFlavour(chosenName, chosenIndex ?? 0);

  const candleXs = [108, 142, 178, 212];

  return (
    <section className="mx-auto flex min-h-[84vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-10 text-center">
      <div className="glass-card w-full rounded-3xl p-6 sm:p-9">
        {chosenIndex === null ? (
          <div className="space-y-6">
            <div>
              <span className="inline-block rounded-full bg-[var(--theme-bg)] px-3.5 py-1 text-xs font-bold text-[var(--theme-primary)]">
                Chef Kitty&apos;s Patisserie 🐱🍰
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Pick your favourite cake flavour 🍰
              </h2>
              <p className="mt-1 text-sm opacity-75">
                Tap one card and watch Chef Kitty layer, glaze &amp; decorate
                it!
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {flavours.map((flavour, idx) => {
                const choc = isChocolateFlavour(flavour, idx);
                return (
                  <motion.button
                    key={`${flavour}-${idx}`}
                    type="button"
                    whileHover={prefersReduced ? undefined : { scale: 1.04, y: -4 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                    onClick={() => setChosenIndex(idx)}
                    className="flex flex-col items-center rounded-3xl border-2 border-[var(--theme-card)] bg-white/90 p-6 text-[#0B3A53] shadow-sm transition hover:border-[var(--theme-primary)]"
                  >
                    <span className="text-5xl">{choc ? "🍫" : "🥭"}</span>
                    <span className="mt-3 text-xl font-extrabold">
                      {flavour}
                    </span>
                    <span className="mt-1 text-xs font-semibold opacity-65">
                      {choc
                        ? "Dark ganache drip & cherries"
                        : "Golden mango glaze & mint"}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                {allBlownOut
                  ? "Make a wish ✨"
                  : buildStep < 4
                    ? `Crafting your ${chosenName} cake ${isChoc ? "🍫" : "🥭"}...`
                    : "Tap the candles to blow them out 🕯️"}
              </h2>
              <p className="mt-1 text-xs font-semibold opacity-75">
                {allBlownOut
                  ? "Every single birthday wish is yours! 💙"
                  : buildStep === 4
                    ? `${litCandles.filter(Boolean).length} flame(s) glowing`
                    : "Stacking layers, glaze & toppings..."}
              </p>
            </div>

            <div className="relative mx-auto flex max-w-lg flex-col items-center justify-center pt-2 sm:flex-row sm:items-end sm:gap-2">
              <div className="order-2 sm:order-1">
                <KawaiiCat mood="chef" size={96} />
              </div>

              {/* Realistic Layered SVG Cake */}
              <div className="order-1 w-full max-w-[330px] sm:order-2">
                <svg
                  viewBox="0 0 320 270"
                  className="h-auto w-full overflow-visible drop-shadow-[0_16px_24px_rgba(11,58,83,0.2)]"
                >
                  <defs>
                    {/* Sponge Gradients */}
                    <linearGradient id="chocSponge" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#4A2511" />
                      <stop offset="35%" stopColor="#7A4426" />
                      <stop offset="70%" stopColor="#61331A" />
                      <stop offset="100%" stopColor="#3B1D0D" />
                    </linearGradient>
                    <linearGradient id="mangoSponge" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#E69A19" />
                      <stop offset="35%" stopColor="#FFD86B" />
                      <stop offset="75%" stopColor="#FFC13B" />
                      <stop offset="100%" stopColor="#D48412" />
                    </linearGradient>

                    {/* Ganache / Mango Glaze Gradients */}
                    <linearGradient id="chocGanache" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4E2A1A" />
                      <stop offset="50%" stopColor="#2B140A" />
                      <stop offset="100%" stopColor="#1B0A04" />
                    </linearGradient>
                    <linearGradient id="mangoGlaze" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFF0A8" />
                      <stop offset="45%" stopColor="#FFB703" />
                      <stop offset="100%" stopColor="#FB8500" />
                    </linearGradient>

                    {/* Realistic Cherry & Mango Slice Gradients */}
                    <radialGradient id="cherryGrad" cx="35%" cy="30%" r="65%">
                      <stop offset="0%" stopColor="#FF758F" />
                      <stop offset="45%" stopColor="#D90429" />
                      <stop offset="100%" stopColor="#7A0016" />
                    </radialGradient>
                    <linearGradient id="mangoCube" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FFE169" />
                      <stop offset="100%" stopColor="#FF9E00" />
                    </linearGradient>

                    {/* Realistic Flame & Glow */}
                    <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFC93C" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#FFC93C" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="flameOuter" x1="0" y1="1" x2="0" y2="0">
                      <stop offset="0%" stopColor="#FF5400" />
                      <stop offset="55%" stopColor="#FFB703" />
                      <stop offset="100%" stopColor="#FFF3B0" />
                    </linearGradient>

                    <linearGradient id="plateGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#DCEEF7" />
                      <stop offset="50%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#CFE7F5" />
                    </linearGradient>
                  </defs>

                  {/* Porcelain Cake Stand / Plate */}
                  <ellipse cx="160" cy="242" rx="135" ry="18" fill="url(#plateGrad)" stroke="#B8EFFF" strokeWidth="2" />
                  <ellipse cx="160" cy="238" rx="116" ry="12" fill="#FFFFFF" opacity="0.85" />

                  {/* Bottom Tier */}
                  {buildStep >= 1 && (
                    <motion.g
                      initial={prefersReduced ? { opacity: 1 } : { y: -45, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    >
                      <path
                        d="M52 175 L52 225 C52 240 268 240 268 225 L268 175 Z"
                        fill={isChoc ? "url(#chocSponge)" : "url(#mangoSponge)"}
                      />
                      {/* Cream filling line */}
                      <path
                        d="M52 200 C110 212 210 212 268 200"
                        fill="none"
                        stroke={isChoc ? "#F7E7CE" : "#FFF8DC"}
                        strokeWidth="4.5"
                        opacity="0.85"
                      />
                      <ellipse
                        cx="160"
                        cy="175"
                        rx="108"
                        ry="16"
                        fill={isChoc ? "#6E3D21" : "#FFD15C"}
                      />
                    </motion.g>
                  )}

                  {/* Top Tier */}
                  {buildStep >= 1 && (
                    <motion.g
                      initial={prefersReduced ? { opacity: 1 } : { y: -55, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
                    >
                      <path
                        d="M72 122 L72 172 C72 186 248 186 248 172 L248 122 Z"
                        fill={isChoc ? "url(#chocSponge)" : "url(#mangoSponge)"}
                      />
                      <ellipse
                        cx="160"
                        cy="122"
                        rx="88"
                        ry="14"
                        fill={isChoc ? "#7E482A" : "#FFE07D"}
                      />
                    </motion.g>
                  )}

                  {/* Frosting & Glossy Drip */}
                  {buildStep >= 2 && (
                    <motion.g
                      initial={prefersReduced ? { opacity: 1 } : { scaleY: 0.1, opacity: 0 }}
                      animate={{ scaleY: 1, opacity: 1 }}
                      style={{ transformOrigin: "160px 115px" }}
                      transition={{ duration: 0.5 }}
                    >
                      {/* Upper Tier Drip */}
                      <path
                        d="M70 122 C70 110 250 110 250 122 L250 138 C242 152 232 132 222 146 C212 162 200 132 188 148 C176 164 166 134 154 150 C142 165 130 134 118 148 C106 160 96 135 84 146 C76 154 70 140 70 138 Z"
                        fill={isChoc ? "url(#chocGanache)" : "url(#mangoGlaze)"}
                      />
                      {/* Glossy Top Oval */}
                      <ellipse
                        cx="160"
                        cy="120"
                        rx="90"
                        ry="15"
                        fill={isChoc ? "url(#chocGanache)" : "url(#mangoGlaze)"}
                      />
                      {/* Specular Gloss Highlight Arcs */}
                      <path
                        d="M95 117 Q145 109 205 115"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        strokeLinecap="round"
                        opacity="0.45"
                      />
                      <path
                        d="M52 175 C52 186 268 186 268 175 L268 188 C258 202 246 184 234 198 C222 212 208 186 194 200 C180 214 166 186 152 200 C138 214 124 186 110 200 C96 212 82 186 68 198 C60 204 52 192 52 188 Z"
                        fill={isChoc ? "url(#chocGanache)" : "url(#mangoGlaze)"}
                        opacity="0.92"
                      />
                    </motion.g>
                  )}

                  {/* Realistic Toppings */}
                  {buildStep >= 3 && (
                    <motion.g
                      initial={prefersReduced ? { opacity: 1 } : { y: -26, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 240, damping: 14 }}
                    >
                      {isChoc ? (
                        <>
                          {/* Chocolate Shavings */}
                          <rect x="115" y="114" width="12" height="5" rx="2" transform="rotate(-18 121 116)" fill="#5C3018" />
                          <rect x="155" y="118" width="13" height="5" rx="2" transform="rotate(14 161 120)" fill="#42200E" />
                          <rect x="192" y="113" width="12" height="5" rx="2" transform="rotate(-12 198 115)" fill="#5C3018" />
                          {/* Glossy Red Cherries */}
                          {[100, 140, 180, 220].map((cx, i) => (
                            <g key={cx}>
                              <path
                                d={`M${cx} ${111 - (i % 2)} Q${cx + 4} 97 ${cx + 10} 94`}
                                fill="none"
                                stroke="#3FA34D"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                              />
                              <circle cx={cx} cy={113 - (i % 2)} r="8.5" fill="url(#cherryGrad)" />
                              <ellipse cx={cx - 3} cy={110 - (i % 2)} rx="2.8" ry="1.8" fill="#FFFFFF" opacity="0.7" />
                            </g>
                          ))}
                        </>
                      ) : (
                        <>
                          {/* Fresh Mango Cubes & Slices + Mint Leaves */}
                          {[98, 134, 174, 212].map((mx, i) => (
                            <g key={mx}>
                              {/* Mint Leaf */}
                              <path
                                d={`M${mx + 6} 112 C${mx + 14} 102, ${mx + 22} 106, ${mx + 10} 117 Z`}
                                fill="#3FA34D"
                              />
                              {/* Mango Slice / Cube */}
                              <rect
                                x={mx - 8}
                                y={107 - (i % 2)}
                                width="17"
                                height="12"
                                rx="4"
                                transform={`rotate(${i % 2 === 0 ? -10 : 12} ${mx} 113)`}
                                fill="url(#mangoCube)"
                                stroke="#FFEAA7"
                                strokeWidth="1"
                              />
                            </g>
                          ))}
                        </>
                      )}
                    </motion.g>
                  )}

                  {/* 4 Interactive Candles */}
                  {buildStep >= 4 &&
                    candleXs.map((cx, idx) => {
                      const lit = litCandles[idx];
                      const puff = puffs[idx];
                      return (
                        <motion.g
                          key={cx}
                          initial={prefersReduced ? { opacity: 1 } : { y: -25, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{
                            delay: prefersReduced ? 0 : idx * 0.08,
                            type: "spring",
                            stiffness: 260,
                          }}
                          onClick={() => blowCandle(idx)}
                          className="cursor-pointer"
                        >
                          {/* Invisible larger hit target for easy phone tapping */}
                          <rect x={cx - 16} y="42" width="32" height="72" fill="transparent" />

                          {/* Candle Body with stripes & highlight */}
                          <rect
                            x={cx - 5}
                            y="76"
                            width="10"
                            height="38"
                            rx="3"
                            fill="#8CE5FF"
                            stroke="#00C8FF"
                            strokeWidth="1.2"
                          />
                          <line x1={cx - 4} y1="86" x2={cx + 4} y2="91" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.7" />
                          <line x1={cx - 4} y1="98" x2={cx + 4} y2="103" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.7" />
                          {/* Wick */}
                          <line x1={cx} y1="71" x2={cx} y2="76" stroke="#3B2214" strokeWidth="1.8" />

                          {/* Realistic Flickering Flame + Glow */}
                          {lit && (
                            <motion.g
                              style={{ transformOrigin: `${cx}px 70px` }}
                              animate={
                                prefersReduced
                                  ? undefined
                                  : { scale: [1, 1.12, 0.95, 1.08, 1], rotate: [-3, 4, -2, 3, 0] }
                              }
                              transition={{
                                duration: 0.75 + idx * 0.08,
                                repeat: Infinity,
                              }}
                            >
                              <circle cx={cx} cy="58" r="18" fill="url(#flameGlow)" />
                              <path
                                d={`M${cx} 44 C${cx + 8} 55, ${cx + 7} 69, ${cx} 70 C${cx - 7} 69, ${cx - 8} 55, ${cx} 44 Z`}
                                fill="url(#flameOuter)"
                              />
                              <path
                                d={`M${cx} 54 C${cx + 3.5} 60, ${cx + 3} 67, ${cx} 68 C${cx - 3} 67, ${cx - 3.5} 60, ${cx} 54 Z`}
                                fill="#FFFDE7"
                              />
                            </motion.g>
                          )}

                          {/* Smoke Wisp + Sparkle on Blowout */}
                          <AnimatePresence>
                            {puff && !prefersReduced && (
                              <motion.g
                                initial={{ y: 0, opacity: 1 }}
                                animate={{ y: -26, opacity: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.8 }}
                              >
                                <path
                                  d={`M${cx} 68 Q${cx - 5} 58 ${cx + 2} 50 Q${cx + 7} 43 ${cx} 36`}
                                  fill="none"
                                  stroke="#94A3B8"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                />
                                <text x={cx + 8} y="54" fontSize="14">✨</text>
                              </motion.g>
                            )}
                          </AnimatePresence>
                        </motion.g>
                      );
                    })}
                </svg>
              </div>
            </div>

            {allBlownOut && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                onClick={onContinue}
                className="btn-primary mt-3 inline-flex items-center gap-2 rounded-2xl px-8 py-3.5 text-sm font-bold"
              >
                Continue to Sweet Wishes 💖
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

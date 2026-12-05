"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export type CatMood =
  | "happy"
  | "peeking"
  | "waving"
  | "chef"
  | "shy"
  | "cheering"
  | "balloon"
  | "cake";

interface KawaiiCatProps {
  mood?: CatMood;
  coatColor?: string;
  accentColor?: string;
  outlineColor?: string;
  size?: number;
  delay?: number;
  className?: string;
}

export function KawaiiCat({
  mood = "happy",
  coatColor = "#FFF8F0",
  accentColor = "#8CE5FF",
  outlineColor = "#0B3A53",
  size = 110,
  delay = 0,
  className = "",
}: KawaiiCatProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      className={`overflow-visible select-none ${className}`}
      animate={
        prefersReduced
          ? undefined
          : mood === "cheering" || mood === "happy"
            ? { y: [0, -8, 0] }
            : mood === "shy"
              ? { y: [0, 3, 0], rotate: [0, -2, 2, 0] }
              : { y: [0, -4, 0] }
      }
      transition={{
        duration: mood === "cheering" ? 1.4 : 2.6,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      aria-hidden="true"
    >
      {/* Balloon prop */}
      {mood === "balloon" && (
        <motion.g
          animate={prefersReduced ? undefined : { y: [0, -5, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "112px 58px" }}
        >
          <path
            d="M112 58 Q106 82 100 96"
            fill="none"
            stroke={outlineColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <ellipse
            cx="114"
            cy="32"
            rx="16"
            ry="20"
            fill={accentColor}
            stroke={outlineColor}
            strokeWidth="3.5"
          />
          <ellipse cx="109" cy="24" rx="4" ry="6" fill="#FFFFFF" opacity="0.65" />
        </motion.g>
      )}

      {/* Wagging Tail */}
      <motion.path
        d="M96 105 C118 104, 126 84, 114 76"
        fill="none"
        stroke={outlineColor}
        strokeWidth="9"
        strokeLinecap="round"
        style={{ transformOrigin: "96px 105px" }}
        animate={prefersReduced ? undefined : { rotate: [-8, 12, -8] }}
        transition={{ duration: 1.6, delay, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M96 105 C118 104, 126 84, 114 76"
        fill="none"
        stroke={coatColor}
        strokeWidth="4.5"
        strokeLinecap="round"
        style={{ transformOrigin: "96px 105px" }}
        animate={prefersReduced ? undefined : { rotate: [-8, 12, -8] }}
        transition={{ duration: 1.6, delay, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Chubby Round Body */}
      <ellipse
        cx="70"
        cy="102"
        rx="34"
        ry="25"
        fill={coatColor}
        stroke={outlineColor}
        strokeWidth="4"
      />

      {/* Little Collar Ribbon */}
      <path
        d="M46 86 Q70 95 94 86"
        fill="none"
        stroke={accentColor}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle
        cx="70"
        cy="93"
        r="5"
        fill="#FFC93C"
        stroke={outlineColor}
        strokeWidth="2.5"
      />

      {/* Left Ear (with subtle twitch) */}
      <motion.g
        style={{ transformOrigin: "40px 42px" }}
        animate={prefersReduced ? undefined : { rotate: [0, -5, 0, 0] }}
        transition={{ duration: 3.4, delay: delay + 0.4, repeat: Infinity }}
      >
        <path
          d="M32 52 L28 22 L54 36 Z"
          fill={coatColor}
          stroke={outlineColor}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M35 46 L33 29 L48 37 Z" fill="#FFB6C9" />
      </motion.g>

      {/* Right Ear */}
      <motion.g
        style={{ transformOrigin: "100px 42px" }}
        animate={prefersReduced ? undefined : { rotate: [0, 5, 0, 0] }}
        transition={{ duration: 3.8, delay: delay + 0.9, repeat: Infinity }}
      >
        <path
          d="M108 52 L112 22 L86 36 Z"
          fill={coatColor}
          stroke={outlineColor}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M105 46 L107 29 L92 37 Z" fill="#FFB6C9" />
      </motion.g>

      {/* Round Chubby Head */}
      <ellipse
        cx="70"
        cy="62"
        rx="39"
        ry="31"
        fill={coatColor}
        stroke={outlineColor}
        strokeWidth="4"
      />

      {/* Chef Hat if mood === "chef" */}
      {mood === "chef" && (
        <g transform="translate(42, 4)">
          <path
            d="M10 28 C2 16, 12 4, 22 10 C28 0, 42 4, 40 16 C48 16, 50 28, 42 30 L12 30 Z"
            fill="#FFFFFF"
            stroke={outlineColor}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <rect
            x="12"
            y="28"
            width="30"
            height="8"
            rx="3"
            fill="#FFFFFF"
            stroke={outlineColor}
            strokeWidth="3"
          />
        </g>
      )}

      {/* Soft Blush Cheeks */}
      <ellipse cx="44" cy="69" rx="7" ry="4.2" fill="#FF9EBB" opacity="0.72" />
      <ellipse cx="96" cy="69" rx="7" ry="4.2" fill="#FF9EBB" opacity="0.72" />

      {/* Eyes (blinking animation) */}
      {mood === "shy" ? (
        <>
          <path
            d="M47 60 Q52 55 57 60"
            fill="none"
            stroke={outlineColor}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M83 60 Q88 55 93 60"
            fill="none"
            stroke={outlineColor}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </>
      ) : (
        <motion.g
          style={{ transformOrigin: "70px 59px" }}
          animate={prefersReduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{
            duration: 3.6,
            delay,
            repeat: Infinity,
            times: [0, 0.46, 0.5, 0.54, 1],
          }}
        >
          <circle cx="52" cy="59" r="5" fill={outlineColor} />
          <circle cx="50.5" cy="57.2" r="1.8" fill="#FFFFFF" />
          <circle cx="88" cy="59" r="5" fill={outlineColor} />
          <circle cx="86.5" cy="57.2" r="1.8" fill="#FFFFFF" />
        </motion.g>
      )}

      {/* Tiny Nose & ":3" Mouth */}
      <polygon points="67,64 73,64 70,67.5" fill="#FF7EA5" />
      <path
        d="M62 70 Q66 74 70 69 Q74 74 78 70"
        fill="none"
        stroke={outlineColor}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Whiskers */}
      <line x1="25" y1="62" x2="36" y2="64" stroke={outlineColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="24" y1="70" x2="36" y2="69" stroke={outlineColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="115" y1="62" x2="104" y2="64" stroke={outlineColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="116" y1="70" x2="104" y2="69" stroke={outlineColor} strokeWidth="2.5" strokeLinecap="round" />

      {/* Paws */}
      {mood === "shy" ? (
        <>
          <ellipse cx="52" cy="78" rx="9" ry="7" fill={coatColor} stroke={outlineColor} strokeWidth="3.5" />
          <ellipse cx="88" cy="78" rx="9" ry="7" fill={coatColor} stroke={outlineColor} strokeWidth="3.5" />
        </>
      ) : mood === "waving" || mood === "cheering" ? (
        <>
          <motion.ellipse
            cx="38"
            cy="90"
            rx="9"
            ry="7"
            fill={coatColor}
            stroke={outlineColor}
            strokeWidth="3.5"
            animate={prefersReduced ? undefined : { y: [0, -10, 0], rotate: [-10, 14, -10] }}
            transition={{ duration: 0.9, repeat: Infinity }}
          />
          <ellipse cx="98" cy="103" rx="9" ry="7" fill={coatColor} stroke={outlineColor} strokeWidth="3.5" />
        </>
      ) : (
        <>
          <ellipse cx="47" cy="105" rx="9" ry="7" fill={coatColor} stroke={outlineColor} strokeWidth="3.5" />
          <ellipse cx="93" cy="105" rx="9" ry="7" fill={coatColor} stroke={outlineColor} strokeWidth="3.5" />
        </>
      )}

      {/* Tiny Cake prop if mood === "cake" */}
      {mood === "cake" && (
        <g transform="translate(88, 86)">
          <rect
            x="0"
            y="10"
            width="28"
            height="18"
            rx="5"
            fill="#FFC93C"
            stroke={outlineColor}
            strokeWidth="3"
          />
          <path
            d="M0 14 Q7 20 14 14 Q21 20 28 14 L28 10 L0 10 Z"
            fill="#FFFFFF"
            stroke={outlineColor}
            strokeWidth="2.5"
          />
          <line x1="14" y1="2" x2="14" y2="10" stroke="#FF6B9D" strokeWidth="3" />
          <circle cx="14" cy="0" r="3" fill="#FF9800" />
        </g>
      )}
    </motion.svg>
  );
}

/**
 * Two round chubby kawaii kittens hugging tightly with a pulsing heart above.
 */
export function HuggingKittens({
  outlineColor = "#5C1B3A",
  size = 170,
}: {
  outlineColor?: string;
  size?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      width={size}
      height={Math.round(size * 0.72)}
      viewBox="0 0 220 155"
      className="mx-auto overflow-visible select-none"
      animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden="true"
    >
      {/* Floating Heart Above */}
      <motion.text
        x="110"
        y="26"
        textAnchor="middle"
        fontSize="24"
        animate={prefersReduced ? undefined : { scale: [1, 1.25, 1], y: [0, -5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        💖
      </motion.text>

      {/* Left Kitten (Cream) */}
      <g transform="translate(12, 16)">
        <path d="M22 104 C4 102, 2 84, 14 78" fill="none" stroke={outlineColor} strokeWidth="7" strokeLinecap="round" />
        <path d="M22 104 C4 102, 2 84, 14 78" fill="none" stroke="#FFF9F2" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="62" cy="98" rx="34" ry="26" fill="#FFF9F2" stroke={outlineColor} strokeWidth="4" />
        <path d="M30 48 L26 20 L50 34 Z" fill="#FFF9F2" stroke={outlineColor} strokeWidth="4" strokeLinejoin="round" />
        <path d="M33 43 L30 26 L45 35 Z" fill="#FFB6C9" />
        <path d="M90 48 L94 20 L70 34 Z" fill="#FFF9F2" stroke={outlineColor} strokeWidth="4" strokeLinejoin="round" />
        <path d="M87 43 L90 26 L75 35 Z" fill="#FFB6C9" />
        <ellipse cx="60" cy="58" rx="36" ry="29" fill="#FFF9F2" stroke={outlineColor} strokeWidth="4" />
        <ellipse cx="38" cy="64" rx="6.5" ry="4" fill="#FF9EBB" opacity="0.75" />
        <ellipse cx="82" cy="64" rx="6.5" ry="4" fill="#FF9EBB" opacity="0.75" />
        <path d="M44 55 Q49 50 54 55" fill="none" stroke={outlineColor} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M68 55 Q73 50 78 55" fill="none" stroke={outlineColor} strokeWidth="3.5" strokeLinecap="round" />
        <polygon points="58,60 64,60 61,63" fill="#FF7EA5" />
        <path d="M54 66 Q58 70 61 65 Q64 70 68 66" fill="none" stroke={outlineColor} strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Right Kitten (Blush Pink) */}
      <g transform="translate(86, 18)">
        <path d="M98 102 C116 100, 118 82, 106 76" fill="none" stroke={outlineColor} strokeWidth="7" strokeLinecap="round" />
        <path d="M98 102 C116 100, 118 82, 106 76" fill="none" stroke="#FFE6F0" strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="58" cy="96" rx="34" ry="26" fill="#FFE6F0" stroke={outlineColor} strokeWidth="4" />
        <path d="M30 48 L26 20 L50 34 Z" fill="#FFE6F0" stroke={outlineColor} strokeWidth="4" strokeLinejoin="round" />
        <path d="M33 43 L30 26 L45 35 Z" fill="#FF9EBB" />
        <path d="M90 48 L94 20 L70 34 Z" fill="#FFE6F0" stroke={outlineColor} strokeWidth="4" strokeLinejoin="round" />
        <path d="M87 43 L90 26 L75 35 Z" fill="#FF9EBB" />
        <ellipse cx="60" cy="58" rx="36" ry="29" fill="#FFE6F0" stroke={outlineColor} strokeWidth="4" />
        <ellipse cx="38" cy="64" rx="6.5" ry="4" fill="#FF8FB8" opacity="0.75" />
        <ellipse cx="82" cy="64" rx="6.5" ry="4" fill="#FF8FB8" opacity="0.75" />
        <path d="M44 55 Q49 50 54 55" fill="none" stroke={outlineColor} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M68 55 Q73 50 78 55" fill="none" stroke={outlineColor} strokeWidth="3.5" strokeLinecap="round" />
        <polygon points="57,60 63,60 60,63" fill="#E84A8A" />
        <path d="M53 66 Q57 70 60 65 Q63 70 67 66" fill="none" stroke={outlineColor} strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Overlapping Hugging Paws in Center */}
      <ellipse cx="104" cy="106" rx="11" ry="8" fill="#FFF9F2" stroke={outlineColor} strokeWidth="3.5" />
      <ellipse cx="118" cy="108" rx="11" ry="8" fill="#FFE6F0" stroke={outlineColor} strokeWidth="3.5" />
    </motion.svg>
  );
}

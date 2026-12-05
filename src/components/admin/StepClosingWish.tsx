"use client";

import React from "react";

interface StepClosingWishProps {
  closingWish: string;
  closingFrom: string;
  onChangeWish: (val: string) => void;
  onChangeFrom: (val: string) => void;
}

export function StepClosingWish({
  closingWish,
  closingFrom,
  onChangeWish,
  onChangeFrom,
}: StepClosingWishProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#0B3A53]">
          Closing Wish 💖🪷
        </h2>
        <p className="text-sm text-[#0B3A53]/70">
          Shown on the very last glowing screen alongside two hugging kawaii
          kittens and the sunflower + lotus bouquet.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-[#FFD6E7] bg-[#FFF4F8]/75 p-5">
        <div>
          <label
            htmlFor="closingWish"
            className="mb-1.5 block text-xs font-semibold text-[#0B3A53]"
          >
            Main Closing Wish *
          </label>
          <input
            id="closingWish"
            type="text"
            value={closingWish}
            onChange={(e) => onChangeWish(e.target.value)}
            placeholder="Happy Birthday, my love"
            className="w-full rounded-2xl border border-[#FFD6E7] bg-white px-4 py-3 text-sm font-semibold text-[#5C1B3A] focus:border-[#E84A8A] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="closingFrom"
            className="mb-1.5 block text-xs font-semibold text-[#0B3A53]"
          >
            From (signature name) *
          </label>
          <input
            id="closingFrom"
            type="text"
            value={closingFrom}
            onChange={(e) => onChangeFrom(e.target.value)}
            placeholder="e.g. Alex"
            className="w-full rounded-2xl border border-[#FFD6E7] bg-white px-4 py-3 text-sm font-semibold text-[#5C1B3A] focus:border-[#E84A8A] focus:outline-none"
          />
        </div>

        <div className="rounded-2xl border border-[#FFD6E7] bg-white/85 p-4 text-center">
          <p className="text-lg font-extrabold text-[#E84A8A]">
            {closingWish || "Happy Birthday, my love"} 💖
          </p>
          <p className="mt-1 font-script text-xl text-[#5C1B3A]">
            From {closingFrom || "Me"} 🪷
          </p>
        </div>
      </div>
    </div>
  );
}

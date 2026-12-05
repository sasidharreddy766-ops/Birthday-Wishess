"use client";

import React from "react";

interface Step5CakeProps {
  cakeFlavours: [string, string];
  onChange: (flavours: [string, string]) => void;
}

export function Step5Cake({ cakeFlavours, onChange }: Step5CakeProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#0B3A53]">
          Birthday Cake Flavours 🍰
        </h2>
        <p className="text-sm text-[#0B3A53]/70">
          The birthday star will choose one of these two flavours and watch our
          kawaii cat chef bake it!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#B8EFFF] bg-white/85 p-4">
          <div className="mb-2 text-2xl">🍫</div>
          <label
            htmlFor="flavour1"
            className="mb-1.5 block text-xs font-semibold text-[#0B3A53]/85"
          >
            Flavour Option 1 *
          </label>
          <input
            id="flavour1"
            type="text"
            value={cakeFlavours[0]}
            onChange={(e) => onChange([e.target.value, cakeFlavours[1]])}
            placeholder="Chocolate"
            maxLength={30}
            className="w-full rounded-xl border border-[#B8EFFF] bg-[#E3F8FF]/45 px-3.5 py-2.5 text-sm font-semibold text-[#0B3A53] focus:border-[#00C8FF] focus:outline-none"
          />
        </div>

        <div className="rounded-2xl border border-[#B8EFFF] bg-white/85 p-4">
          <div className="mb-2 text-2xl">🥭</div>
          <label
            htmlFor="flavour2"
            className="mb-1.5 block text-xs font-semibold text-[#0B3A53]/85"
          >
            Flavour Option 2 *
          </label>
          <input
            id="flavour2"
            type="text"
            value={cakeFlavours[1]}
            onChange={(e) => onChange([cakeFlavours[0], e.target.value])}
            placeholder="Mango"
            maxLength={30}
            className="w-full rounded-xl border border-[#B8EFFF] bg-[#E3F8FF]/45 px-3.5 py-2.5 text-sm font-semibold text-[#0B3A53] focus:border-[#00C8FF] focus:outline-none"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => onChange(["Chocolate", "Mango"])}
        className="text-xs font-semibold text-[#00C8FF] underline-offset-4 hover:underline"
      >
        Reset to default (Chocolate &amp; Mango)
      </button>
    </div>
  );
}

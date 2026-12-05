"use client";

import React from "react";
import type { BirthdayDetails } from "@/types/birthday";

interface Step1DetailsProps {
  details: BirthdayDetails;
  onChange: (updated: BirthdayDetails) => void;
}

export function Step1Details({ details, onChange }: Step1DetailsProps) {
  const update = <K extends keyof BirthdayDetails>(
    key: K,
    value: BirthdayDetails[K]
  ) => {
    onChange({ ...details, [key]: value });
  };

  const inputClasses =
    "w-full rounded-2xl border border-[#B8EFFF] bg-white/90 px-4 py-3 text-sm text-[#0B3A53] placeholder:text-[#0B3A53]/45 focus:border-[#00C8FF] focus:outline-none focus:ring-2 focus:ring-[#00C8FF]/25 transition";

  const labelClasses =
    "mb-1.5 block text-xs font-semibold tracking-wide text-[#0B3A53]/85";

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#0B3A53]">
          Birthday Person Details 🎂
        </h2>
        <p className="text-sm text-[#0B3A53]/70">
          Who is this adorable surprise made for?
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClasses} htmlFor="name">
            Name *
          </label>
          <input
            id="name"
            type="text"
            value={details.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="e.g. Maya"
            className={inputClasses}
            required
          />
        </div>

        <div>
          <label className={labelClasses} htmlFor="nickname">
            Nickname
          </label>
          <input
            id="nickname"
            type="text"
            value={details.nickname}
            onChange={(e) => update("nickname", e.target.value)}
            placeholder="e.g. May-May"
            className={inputClasses}
          />
        </div>

        <div>
          <label className={labelClasses} htmlFor="dob">
            Date of Birth *
          </label>
          <input
            id="dob"
            type="date"
            value={details.dob}
            onChange={(e) => update("dob", e.target.value)}
            className={inputClasses}
            required
          />
        </div>

        <div>
          <label className={labelClasses} htmlFor="ageTurning">
            Age Turning *
          </label>
          <input
            id="ageTurning"
            type="number"
            min={0}
            max={150}
            value={details.ageTurning || ""}
            onChange={(e) =>
              update("ageTurning", Math.max(0, Number(e.target.value) || 0))
            }
            placeholder="e.g. 24"
            className={inputClasses}
            required
          />
        </div>

        <div>
          <label className={labelClasses} htmlFor="relationship">
            Relationship *
          </label>
          <input
            id="relationship"
            type="text"
            value={details.relationship}
            onChange={(e) => update("relationship", e.target.value)}
            placeholder="e.g. Best Friend, Partner, Cousin"
            className={inputClasses}
            required
          />
        </div>

        <div>
          <label className={labelClasses} htmlFor="senderName">
            Sender Name *
          </label>
          <input
            id="senderName"
            type="text"
            value={details.senderName}
            onChange={(e) => update("senderName", e.target.value)}
            placeholder="e.g. Alex"
            className={inputClasses}
            required
          />
        </div>
      </div>
    </div>
  );
}

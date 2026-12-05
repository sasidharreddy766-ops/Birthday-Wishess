"use client";

import React from "react";

interface Step4LetterProps {
  letterContent: string;
  recipientName: string;
  senderName: string;
  onChange: (value: string) => void;
}

export function Step4Letter({
  letterContent,
  recipientName,
  senderName,
  onChange,
}: Step4LetterProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#0B3A53]">
          Write Your Personal Letter 📜
        </h2>
        <p className="text-sm text-[#0B3A53]/70">
          This will appear line-by-line on aged parchment paper with floating
          hearts &amp; sunflowers.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <label
            htmlFor="letterEditor"
            className="mb-1.5 block text-xs font-semibold text-[#0B3A53]/85"
          >
            Letter Message *
          </label>
          <textarea
            id="letterEditor"
            rows={9}
            value={letterContent}
            onChange={(e) => onChange(e.target.value)}
            placeholder={`Dear ${recipientName || "Birthday Star"},\n\nWrite from the heart...\n\nWith all my love,\n${senderName || "Me"} 💙🌻`}
            className="w-full rounded-2xl border border-[#B8EFFF] bg-white/90 p-4 text-sm text-[#0B3A53] placeholder:text-[#0B3A53]/40 focus:border-[#00C8FF] focus:outline-none focus:ring-2 focus:ring-[#00C8FF]/25"
          />
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-semibold text-[#0B3A53]/85">
            Handwritten Parchment Preview ✨
          </span>
          <div className="old-paper min-h-[224px] rounded-xl p-5">
            <p className="whitespace-pre-wrap font-script text-xl leading-relaxed text-[#4E2F14]">
              {letterContent.trim()
                ? letterContent
                : `Dear ${recipientName || "friend"},\nYour heartfelt letter will appear here on aged parchment paper in warm handwriting... 💙🌻`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

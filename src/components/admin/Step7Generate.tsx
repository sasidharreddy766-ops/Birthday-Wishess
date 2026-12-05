"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import QRCode from "react-qr-code";
import { Check, Copy, Download, ExternalLink, Sparkles } from "lucide-react";

interface Step7GenerateProps {
  slug: string | null;
  storageMode?: "supabase" | "ephemeral-tmp" | "local" | null;
  recipientName: string;
  isSubmitting: boolean;
  onGenerate: () => void;
  onReset: () => void;
}

export function Step7Generate({
  slug,
  storageMode,
  recipientName,
  isSubmitting,
  onGenerate,
  onReset,
}: Step7GenerateProps) {
  const [copied, setCopied] = useState(false);
  const qrWrapperRef = useRef<HTMLDivElement>(null);

  const shareUrl =
    typeof window !== "undefined" && slug
      ? `${window.location.origin}/b/${slug}`
      : slug
        ? `/b/${slug}`
        : "";

  const copyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const downloadQr = () => {
    const svg = qrWrapperRef.current?.querySelector("svg");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const size = 640;
      canvas.width = size;
      canvas.height = size + 70;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#E3F8FF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(40, 40, size - 80, size - 80);

      ctx.drawImage(img, 70, 70, size - 140, size - 140);

      ctx.fillStyle = "#0B3A53";
      ctx.font = "bold 26px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        `Birthday Surprise for ${recipientName || "You"}`,
        size / 2,
        size + 32
      );

      const pngUrl = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = pngUrl;
      a.download = `birthday-qr-${slug}.png`;
      a.click();
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  if (!slug) {
    return (
      <div className="space-y-5 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#E3F8FF] text-3xl shadow-sm">
          🐱🎁
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#0B3A53]">
            Ready to wrap the surprise? ✨
          </h2>
          <p className="mt-1 text-sm text-[#0B3A53]/75">
            We&apos;ll hash the 4-digit PIN with bcrypt, save{" "}
            <span className="font-semibold">{recipientName || "their"}</span>
            &apos;s flipbook, song &amp; letter, and generate a unique QR link.
          </p>
        </div>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={onGenerate}
          className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-bold transition active:scale-[0.98] disabled:opacity-60 sm:w-auto"
        >
          <Sparkles className="h-5 w-5" />
          {isSubmitting ? "Creating Surprise..." : "Generate Birthday Page 💙"}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 text-center">
      <div>
        <span className="inline-block rounded-full bg-[#FFC93C]/30 px-3.5 py-1 text-xs font-bold text-[#7A4A1E]">
          🎉 Surprise Created!
        </span>
        <h2 className="mt-2 text-2xl font-bold text-[#0B3A53]">
          Share with {recipientName} 💙
        </h2>
        <p className="mt-1 text-sm text-[#0B3A53]/70">
          Send this private link or print the QR code on a birthday card!
        </p>
      </div>

      {storageMode === "ephemeral-tmp" && (
        <div className="rounded-2xl border border-[#FFC93C] bg-[#FFC93C]/20 px-4 py-3 text-left text-xs font-medium text-[#7A4A1E]">
          <strong>Preview Mode on Vercel:</strong> Supabase keys are not set in
          Vercel Environment Variables yet, so this page is stored in temporary
          server memory (<code>/tmp</code>). Connect Supabase in Vercel Settings
          for permanent sharing!
        </div>
      )}

      <div className="flex flex-col items-stretch gap-2 rounded-2xl border border-[#B8EFFF] bg-white/85 p-3 sm:flex-row sm:items-center">
        <input
          type="text"
          readOnly
          value={shareUrl}
          aria-label="Shareable birthday URL"
          className="flex-1 truncate rounded-xl bg-[#E3F8FF]/60 px-3 py-2.5 text-xs font-semibold text-[#0B3A53] focus:outline-none"
        />
        <button
          type="button"
          onClick={copyLink}
          className="btn-primary inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition active:scale-95"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" /> Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" /> Copy Link
            </>
          )}
        </button>
      </div>

      <div className="mx-auto inline-flex flex-col items-center rounded-3xl border-2 border-[#B8EFFF] bg-white p-5 shadow-glass">
        <div ref={qrWrapperRef} className="rounded-2xl bg-white p-2">
          <QRCode
            value={shareUrl || `https://birthday.local/b/${slug}`}
            size={180}
            fgColor="#0B3A53"
            bgColor="#FFFFFF"
          />
        </div>
        <p className="mt-2.5 text-xs font-semibold text-[#0B3A53]/75">
          Scan to unlock /b/{slug}
        </p>
      </div>

      <div className="flex flex-col justify-center gap-3 pt-1 sm:flex-row">
        <button
          type="button"
          onClick={downloadQr}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#5CDBFF] bg-white px-5 py-3 text-sm font-bold text-[#0B3A53] shadow-sm transition hover:bg-[#E3F8FF] active:scale-95"
        >
          <Download className="h-4 w-4 text-[#00C8FF]" /> Download QR
        </button>

        <Link
          href={`/b/${slug}`}
          className="btn-primary inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold transition active:scale-95"
        >
          <ExternalLink className="h-4 w-4" /> Preview Surprise 🎁
        </Link>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="text-xs font-semibold text-[#0B3A53]/65 underline-offset-4 hover:underline"
      >
        + Create another birthday surprise
      </button>
    </div>
  );
}

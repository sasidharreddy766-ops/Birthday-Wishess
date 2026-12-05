"use client";

import React, { useState } from "react";
import { Delete, RotateCcw } from "lucide-react";

interface Step6PinProps {
  pin: string;
  confirmPin: string;
  onChangePin: (pin: string) => void;
  onChangeConfirmPin: (confirmPin: string) => void;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function Step6Pin({
  pin,
  confirmPin,
  onChangePin,
  onChangeConfirmPin,
}: Step6PinProps) {
  const [activeField, setActiveField] = useState<"pin" | "confirm">("pin");

  const currentVal = activeField === "pin" ? pin : confirmPin;
  const setVal = activeField === "pin" ? onChangePin : onChangeConfirmPin;

  const pressDigit = (digit: string) => {
    if (currentVal.length >= 4) return;
    const next = currentVal + digit;
    setVal(next);
    if (activeField === "pin" && next.length === 4) {
      setTimeout(() => setActiveField("confirm"), 180);
    }
  };

  const handleBackspace = () => {
    setVal(currentVal.slice(0, -1));
  };

  const handleClear = () => {
    setVal("");
  };

  const matched = pin.length === 4 && pin === confirmPin;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-[#0B3A53]">
          Set a 4-Digit Secret PIN 🔐
        </h2>
        <p className="text-sm text-[#0B3A53]/70">
          Only the birthday person should know this code. Hashed securely with
          bcrypt.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* PIN & Confirm Indicators */}
        <div className="flex flex-col justify-center space-y-4 rounded-2xl border border-[#B8EFFF] bg-white/80 p-5">
          <button
            type="button"
            onClick={() => setActiveField("pin")}
            className={`rounded-2xl border p-3.5 text-left transition ${
              activeField === "pin"
                ? "border-[#00C8FF] bg-[#E3F8FF]/70 ring-2 ring-[#00C8FF]/25"
                : "border-[#B8EFFF] bg-white"
            }`}
          >
            <span className="block text-xs font-bold text-[#0B3A53]/80">
              1. Enter 4-Digit PIN
            </span>
            <div className="mt-2.5 flex justify-center gap-3">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border text-base font-bold transition ${
                    i < pin.length
                      ? "border-[#00C8FF] bg-[#00C8FF] text-white"
                      : "border-[#B8EFFF] bg-[#E3F8FF]/50 text-transparent"
                  }`}
                >
                  {pin[i] || "•"}
                </span>
              ))}
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveField("confirm")}
            className={`rounded-2xl border p-3.5 text-left transition ${
              activeField === "confirm"
                ? "border-[#00C8FF] bg-[#E3F8FF]/70 ring-2 ring-[#00C8FF]/25"
                : "border-[#B8EFFF] bg-white"
            }`}
          >
            <span className="block text-xs font-bold text-[#0B3A53]/80">
              2. Confirm 4-Digit PIN
            </span>
            <div className="mt-2.5 flex justify-center gap-3">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border text-base font-bold transition ${
                    i < confirmPin.length
                      ? "border-[#00C8FF] bg-[#00C8FF] text-white"
                      : "border-[#B8EFFF] bg-[#E3F8FF]/50 text-transparent"
                  }`}
                >
                  {confirmPin[i] || "•"}
                </span>
              ))}
            </div>
          </button>

          <div className="text-center text-xs font-semibold">
            {matched ? (
              <span className="text-[#3FA34D]">
                PINs match! Protected with bcrypt 🛡️
              </span>
            ) : confirmPin.length === 4 ? (
              <span className="text-rose-600">PINs do not match yet</span>
            ) : (
              <span className="text-[#0B3A53]/60">
                Tap the keypad to enter 4 digits
              </span>
            )}
          </div>
        </div>

        {/* Numeric Keypad */}
        <div className="rounded-2xl border border-[#B8EFFF] bg-white/85 p-4">
          <div className="grid grid-cols-3 gap-2.5">
            {KEYS.map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => pressDigit(digit)}
                className="flex h-12 items-center justify-center rounded-2xl border border-[#B8EFFF] bg-[#E3F8FF]/50 text-lg font-bold text-[#0B3A53] transition hover:bg-[#B8EFFF]/70 active:scale-95"
              >
                {digit}
              </button>
            ))}

            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear PIN"
              className="flex h-12 items-center justify-center rounded-2xl border border-[#B8EFFF] bg-white text-xs font-bold text-[#0B3A53]/75 transition hover:bg-[#E3F8FF] active:scale-95"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => pressDigit("0")}
              className="flex h-12 items-center justify-center rounded-2xl border border-[#B8EFFF] bg-[#E3F8FF]/50 text-lg font-bold text-[#0B3A53] transition hover:bg-[#B8EFFF]/70 active:scale-95"
            >
              0
            </button>

            <button
              type="button"
              onClick={handleBackspace}
              aria-label="Backspace"
              className="flex h-12 items-center justify-center rounded-2xl border border-[#B8EFFF] bg-white text-[#0B3A53]/75 transition hover:bg-[#E3F8FF] active:scale-95"
            >
              <Delete className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

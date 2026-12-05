import { NextResponse } from "next/server";
import {
  checkRateLimit,
  getSessionCookieName,
  recordFailedAttempt,
  resetAttempts,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import { getBirthdayBySlug, stripPasswordHash } from "@/lib/db";

const FUNNY_KISS_MESSAGES = [
  "Wrong code, but I still love you 😘",
  "Nope! Here's a birthday kiss anyway 💋",
  "Not quite the secret PIN, cutie 😘✨",
  "Oops! The kitties blew you a kiss instead 💋🐱",
  "Try again, my favorite human 😘💙",
];

function getClientKey(request: Request, slug: string): string {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  const ip = forwarded.split(",")[0]?.trim() || "local";
  return `${slug}:${ip}`;
}

export async function POST(
  request: Request,
  context: { params: { slug: string } }
) {
  try {
    const { slug } = context.params;
    const clientKey = getClientKey(request, slug);

    const rate = checkRateLimit(clientKey);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `5 wrong guesses! Cool down for ${rate.retryAfterSeconds}s while the kittens rest 😘`,
          retryAfterSeconds: rate.retryAfterSeconds,
          remainingAttempts: 0,
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as { pin?: string };
    const pin = typeof body.pin === "string" ? body.pin : "";

    if (!/^\d{4}$/.test(pin)) {
      return NextResponse.json(
        { error: "Please enter all 4 digits! 🔢" },
        { status: 400 }
      );
    }

    const record = await getBirthdayBySlug(slug);
    if (!record) {
      return NextResponse.json(
        { error: "This birthday surprise link was not found." },
        { status: 404 }
      );
    }

    const matches = await verifyPassword(pin, record.pinHash);
    if (!matches) {
      const updatedRate = recordFailedAttempt(clientKey);
      const funnyMsg =
        FUNNY_KISS_MESSAGES[
          Math.floor(Math.random() * FUNNY_KISS_MESSAGES.length)
        ];

      if (!updatedRate.allowed) {
        return NextResponse.json(
          {
            error: `5 wrong tries! Take a quick ${updatedRate.retryAfterSeconds}s breather 😘💋`,
            retryAfterSeconds: updatedRate.retryAfterSeconds,
            remainingAttempts: 0,
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          error: funnyMsg,
          remainingAttempts: updatedRate.remainingAttempts,
          retryAfterSeconds: 0,
        },
        { status: 401 }
      );
    }

    resetAttempts(clientKey);
    const token = signSessionToken(slug);
    const response = NextResponse.json({
      unlocked: true,
      data: stripPasswordHash(record),
    });

    response.cookies.set(getSessionCookieName(slug), token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return response;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Verification failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

import crypto from "crypto";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

const BCRYPT_ROUNDS = 10;
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours
const MAX_ATTEMPTS = 5;
const COOLDOWN_SECONDS = 60;

function getSessionSecret(): string {
  return (
    process.env.SESSION_SECRET ||
    "dev-only-birthday-surprise-secret-change-in-production"
  );
}

export async function hashPassword(plainPassword: string): Promise<string> {
  return bcrypt.hash(plainPassword, BCRYPT_ROUNDS);
}

export async function verifyPassword(
  plainPassword: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(plainPassword, hash);
}

export function getSessionCookieName(slug: string): string {
  const safeSlug = slug.replace(/[^a-zA-Z0-9_-]/g, "");
  return `bs_unlock_${safeSlug}`;
}

export function signSessionToken(slug: string): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ slug, exp })).toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined,
  expectedSlug: string
): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, providedSig] = parts;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  const sigBufferA = Buffer.from(providedSig);
  const sigBufferB = Buffer.from(expectedSig);
  if (
    sigBufferA.length !== sigBufferB.length ||
    !crypto.timingSafeEqual(sigBufferA, sigBufferB)
  ) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { slug?: string; exp?: number };
    if (parsed.slug !== expectedSlug) return false;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function isSlugUnlocked(slug: string): boolean {
  const cookieStore = cookies();
  const token = cookieStore.get(getSessionCookieName(slug))?.value;
  return verifySessionToken(token, slug);
}

// --- In-memory rate limiter (5 attempts, then 60-second cooldown) ---
interface AttemptEntry {
  failures: number;
  lockedUntil: number | null;
}

const globalForRateLimit = globalThis as unknown as {
  __bsRateLimitMap?: Map<string, AttemptEntry>;
};

const rateLimitMap =
  globalForRateLimit.__bsRateLimitMap ?? new Map<string, AttemptEntry>();
globalForRateLimit.__bsRateLimitMap = rateLimitMap;

export interface RateLimitStatus {
  allowed: boolean;
  remainingAttempts: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(key: string): RateLimitStatus {
  const now = Date.now();
  const entry = rateLimitMap.get(key);

  if (!entry) {
    return { allowed: true, remainingAttempts: MAX_ATTEMPTS, retryAfterSeconds: 0 };
  }

  if (entry.lockedUntil !== null) {
    if (now < entry.lockedUntil) {
      return {
        allowed: false,
        remainingAttempts: 0,
        retryAfterSeconds: Math.ceil((entry.lockedUntil - now) / 1000),
      };
    }
    // Cooldown expired — reset counter
    rateLimitMap.delete(key);
    return { allowed: true, remainingAttempts: MAX_ATTEMPTS, retryAfterSeconds: 0 };
  }

  return {
    allowed: true,
    remainingAttempts: Math.max(0, MAX_ATTEMPTS - entry.failures),
    retryAfterSeconds: 0,
  };
}

export function recordFailedAttempt(key: string): RateLimitStatus {
  const now = Date.now();
  const current = rateLimitMap.get(key) ?? { failures: 0, lockedUntil: null };

  // Reset if previous cooldown expired
  if (current.lockedUntil !== null && now >= current.lockedUntil) {
    current.failures = 0;
    current.lockedUntil = null;
  }

  current.failures += 1;

  if (current.failures >= MAX_ATTEMPTS) {
    current.lockedUntil = now + COOLDOWN_SECONDS * 1000;
    rateLimitMap.set(key, current);
    return {
      allowed: false,
      remainingAttempts: 0,
      retryAfterSeconds: COOLDOWN_SECONDS,
    };
  }

  rateLimitMap.set(key, current);
  return {
    allowed: true,
    remainingAttempts: MAX_ATTEMPTS - current.failures,
    retryAfterSeconds: 0,
  };
}

export function resetAttempts(key: string): void {
  rateLimitMap.delete(key);
}

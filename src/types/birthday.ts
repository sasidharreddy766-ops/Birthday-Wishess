import type { ThemeId } from "@/lib/themes";

export type SongMode = "audio" | "youtube";

export interface BirthdaySong {
  mode: SongMode;
  title: string;
  artist: string;
  /** Audio URL (/api/demo-audio, /uploads/..., Supabase URL, or data:audio/...) when mode === 'audio' */
  url: string;
  /** Extracted 11-char YouTube video ID when mode === 'youtube' */
  youtubeId?: string;
}

export interface BirthdayPhoto {
  id: string;
  url: string;
  line: string;
}

export interface BirthdayDetails {
  name: string;
  nickname: string;
  dob: string;
  ageTurning: number;
  relationship: string;
  senderName: string;
}

/**
 * Full stored record including pinHash.
 * NEVER send `pinHash` to the browser!
 */
export interface BirthdayRecord extends BirthdayDetails {
  id: string;
  slug: string;
  themeId: ThemeId;
  photos: BirthdayPhoto[];
  song1: BirthdaySong;
  song2: BirthdaySong;
  letterContent: string;
  message2: string;
  message2Images: string[];
  cakeFlavours: [string, string];
  closingWish: string;
  closingFrom: string;
  pinHash: string;
  createdAt: string;
}

/**
 * Safe public metadata shown on the PIN lock screen (contains zero secret content).
 * Notice: starting theme IS needed for Step 1 lock screen styling!
 */
export interface BirthdayLockMetadata {
  slug: string;
  exists: boolean;
  themeId: ThemeId;
}

/**
 * Unlocked payload returned ONLY after valid server-side 4-digit PIN verification.
 */
export type BirthdayUnlockedData = Omit<BirthdayRecord, "pinHash">;

export interface CreateBirthdayPayload {
  themeId: ThemeId;
  details: BirthdayDetails;
  photos: Array<{
    id: string;
    dataUrl: string;
    line: string;
  }>;
  song1: {
    mode: SongMode;
    title: string;
    artist: string;
    audioSource: string;
    youtubeId?: string;
  };
  song2: {
    mode: SongMode;
    title: string;
    artist: string;
    audioSource: string;
    youtubeId?: string;
  };
  letterContent: string;
  message2: string;
  message2Images: string[];
  cakeFlavours: [string, string];
  closingWish: string;
  closingFrom: string;
  pin: string;
}

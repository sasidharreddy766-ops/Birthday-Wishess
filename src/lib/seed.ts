import bcrypt from "bcryptjs";
import type { BirthdayRecord } from "@/types/birthday";
import { ROMANTIC_PICKUP_LINES } from "@/lib/pickup-lines";

export const DEMO_SLUG = "demo-sunflower";
export const DEMO_PIN = "1204";

/**
 * Generates the seeded demo birthday so anyone can test the full 10-step flow
 * immediately at /b/demo-sunflower with 4-digit PIN "1204".
 */
export function buildDemoBirthday(): BirthdayRecord {
  const pinHash = bcrypt.hashSync(DEMO_PIN, 10);

  return {
    id: "00000000-0000-4000-8000-000000000001",
    slug: DEMO_SLUG,
    themeId: "sky-blue",
    name: "Maya",
    nickname: "May-May",
    dob: "2002-12-04",
    ageTurning: 24,
    relationship: "Sweetheart",
    senderName: "Alex",
    photos: Array.from({ length: 12 }, (_, index) => ({
      id: `demo-photo-${index + 1}`,
      url: `/demo/memory-${index + 1}.svg`,
      line: ROMANTIC_PICKUP_LINES[index],
    })),
    song1: {
      mode: "audio",
      title: "Sunflower Lullaby",
      artist: "SkyBloom Music Box",
      url: "/api/demo-audio",
    },
    song2: {
      mode: "audio",
      title: "Lotus Moonlight",
      artist: "SkyBloom Music Box",
      url: "/api/demo-audio?variant=lotus",
    },
    letterContent: [
      "My dearest Maya,",
      "Happy 24th Birthday! From sleepy coffee mornings to spontaneous sunset drives, you somehow turn every ordinary Tuesday into a memory I want to replay forever.",
      "Thank you for being the gentlest, funniest, and brightest part of my world. Whenever the sky feels cloudy, your laugh brings the sunshine right back.",
      "Keep blooming boldly, keep dreaming big, and save me the corner piece of your birthday cake!",
      "With all my heart,\nAlex 💙🌻",
    ].join("\n\n"),
    message2: [
      "Every single picture here is a reminder of how lucky I am to walk beside you.",
      "Like a lotus blooming softly above the water, you bring calm, beauty, and joy into every room.",
      "Here's to a thousand more sunsets, inside jokes, and sweet adventures together! 🪷💖",
    ].join("\n"),
    message2Images: ["/demo/memory-12.svg"],
    cakeFlavours: ["Chocolate", "Mango"],
    closingWish: "Happy Birthday, my love",
    closingFrom: "Alex",
    pinHash,
    createdAt: "2026-12-04T00:00:00.000Z",
  };
}

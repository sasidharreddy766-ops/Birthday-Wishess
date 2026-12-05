import { NextResponse } from "next/server";
import { createBirthday } from "@/lib/db";
import { THEMES, type ThemeId } from "@/lib/themes";
import {
  extractYouTubeVideoId,
  isSpotifyUrl,
  SPOTIFY_UNSUPPORTED_MESSAGE,
} from "@/lib/youtube";
import type { CreateBirthdayPayload } from "@/types/birthday";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CreateBirthdayPayload>;

    if (!body.details) {
      return NextResponse.json(
        { error: "Birthday person details are required." },
        { status: 400 }
      );
    }

    const { name, dob, ageTurning, relationship, senderName } = body.details;
    if (
      !name?.trim() ||
      !dob?.trim() ||
      typeof ageTurning !== "number" ||
      Number.isNaN(ageTurning) ||
      ageTurning < 0 ||
      ageTurning > 150 ||
      !relationship?.trim() ||
      !senderName?.trim()
    ) {
      return NextResponse.json(
        { error: "Please fill in all required details in Step 2." },
        { status: 400 }
      );
    }

    const photos = Array.isArray(body.photos) ? body.photos : [];
    if (photos.length > 12) {
      return NextResponse.json(
        { error: "Maximum 12 photos allowed." },
        { status: 400 }
      );
    }

    // Validate Song 1 & Song 2
    for (const [label, song] of [
      ["Song 1", body.song1],
      ["Song 2", body.song2],
    ] as const) {
      if (!song) {
        return NextResponse.json(
          { error: `${label} configuration is required.` },
          { status: 400 }
        );
      }
      if (isSpotifyUrl(song.audioSource || "")) {
        return NextResponse.json(
          { error: SPOTIFY_UNSUPPORTED_MESSAGE },
          { status: 400 }
        );
      }
      if (song.mode === "youtube") {
        const vid = extractYouTubeVideoId(
          song.youtubeId || song.audioSource || ""
        );
        if (!vid) {
          return NextResponse.json(
            { error: `Please paste a valid YouTube link for ${label}.` },
            { status: 400 }
          );
        }
        song.youtubeId = vid;
      }
    }

    if (!body.letterContent?.trim()) {
      return NextResponse.json(
        { error: "Please write the personal letter in Step 6." },
        { status: 400 }
      );
    }

    if (!body.message2?.trim()) {
      return NextResponse.json(
        { error: "Please write Message 2 for the final collage in Step 7." },
        { status: 400 }
      );
    }

    const cakeFlavours: [string, string] =
      Array.isArray(body.cakeFlavours) &&
      body.cakeFlavours[0]?.trim() &&
      body.cakeFlavours[1]?.trim()
        ? [body.cakeFlavours[0].trim(), body.cakeFlavours[1].trim()]
        : ["Chocolate", "Mango"];

    if (!body.pin || !/^\d{4}$/.test(body.pin)) {
      return NextResponse.json(
        { error: "Secret PIN must be exactly 4 digits (0–9)." },
        { status: 400 }
      );
    }

    const themeId: ThemeId =
      body.themeId && body.themeId in THEMES ? body.themeId : "sky-blue";

    const { slug, storageMode } = await createBirthday({
      themeId,
      details: {
        name: name.trim(),
        nickname: body.details.nickname?.trim() || "",
        dob,
        ageTurning,
        relationship: relationship.trim(),
        senderName: senderName.trim(),
      },
      photos,
      song1: {
        mode: body.song1!.mode === "youtube" ? "youtube" : "audio",
        title: body.song1!.title?.trim() || "Sunflower Lullaby",
        artist: body.song1!.artist?.trim() || "",
        audioSource: body.song1!.audioSource?.trim() || "/api/demo-audio",
        youtubeId: body.song1!.youtubeId,
      },
      song2: {
        mode: body.song2!.mode === "youtube" ? "youtube" : "audio",
        title: body.song2!.title?.trim() || "Lotus Moonlight",
        artist: body.song2!.artist?.trim() || "",
        audioSource:
          body.song2!.audioSource?.trim() || "/api/demo-audio?variant=lotus",
        youtubeId: body.song2!.youtubeId,
      },
      letterContent: body.letterContent.trim(),
      message2: body.message2.trim(),
      message2Images: Array.isArray(body.message2Images)
        ? body.message2Images.slice(0, 4)
        : [],
      cakeFlavours,
      closingWish: body.closingWish?.trim() || "Happy Birthday, my love",
      closingFrom: body.closingFrom?.trim() || senderName.trim(),
      pin: body.pin,
    });

    return NextResponse.json({ slug, storageMode }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create surprise.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

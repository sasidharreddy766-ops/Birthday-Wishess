import fs from "fs/promises";
import os from "os";
import path from "path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type {
  BirthdayLockMetadata,
  BirthdayPhoto,
  BirthdayRecord,
  BirthdaySong,
  BirthdayUnlockedData,
  CreateBirthdayPayload,
} from "@/types/birthday";
import { THEMES, type ThemeId } from "@/lib/themes";
import { hashPassword } from "@/lib/auth";
import { buildDemoBirthday, DEMO_SLUG } from "@/lib/seed";
import { generateSlug } from "@/lib/slug";

const IS_VERCEL = Boolean(process.env.VERCEL);
const LOCAL_DB_DIR = IS_VERCEL
  ? path.join(os.tmpdir(), "birthday-surprise-data")
  : path.join(process.cwd(), "data");
const LOCAL_DB_FILE = path.join(LOCAL_DB_DIR, "birthdays.json");
const LOCAL_UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const SUPABASE_PHOTO_BUCKET = "birthday-photos";
const SUPABASE_AUDIO_BUCKET = "birthday-audio";

function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (
    !url ||
    !serviceKey ||
    url.includes("your-project") ||
    serviceKey.includes("your-service-role")
  ) {
    return null;
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function parseDataUrl(
  dataUrl: string
): { buffer: Buffer; mime: string; ext: string } | null {
  const match = dataUrl.match(/^data:([a-zA-Z0-9.+/-]+);base64,(.+)$/);
  if (!match) return null;
  const mime = match[1].toLowerCase();
  let ext = "bin";
  if (mime.includes("png")) ext = "png";
  else if (mime.includes("webp")) ext = "webp";
  else if (mime.includes("jpeg") || mime.includes("jpg")) ext = "jpg";
  else if (mime.includes("mpeg") || mime.includes("mp3")) ext = "mp3";
  else if (mime.includes("wav")) ext = "wav";
  else if (mime.includes("ogg")) ext = "ogg";
  else if (mime.includes("m4a") || mime.includes("mp4")) ext = "m4a";

  return {
    buffer: Buffer.from(match[2], "base64"),
    mime,
    ext,
  };
}

function normalizeThemeId(id: string | undefined): ThemeId {
  if (id && id in THEMES) return id as ThemeId;
  return "sky-blue";
}

async function readLocalRecords(): Promise<BirthdayRecord[]> {
  await fs.mkdir(LOCAL_DB_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(LOCAL_DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as BirthdayRecord[];
    if (Array.isArray(parsed)) {
      const valid = parsed
        .filter((r) => Boolean(r.pinHash) && Boolean(r.song1) && Boolean(r.song2))
        .map((r) => ({
          ...r,
          message2Images: Array.isArray(r.message2Images)
            ? r.message2Images
            : [],
        }));
      if (valid.length > 0) return valid;
    }
  } catch {
    // Missing or older schema file; re-seed cleanly below
  }

  const seeded = [buildDemoBirthday()];
  await fs.writeFile(LOCAL_DB_FILE, JSON.stringify(seeded, null, 2), "utf8");
  return seeded;
}

async function writeLocalRecords(records: BirthdayRecord[]): Promise<void> {
  await fs.mkdir(LOCAL_DB_DIR, { recursive: true });
  await fs.writeFile(LOCAL_DB_FILE, JSON.stringify(records, null, 2), "utf8");
}

async function savePhotosLocally(
  slug: string,
  photos: CreateBirthdayPayload["photos"]
): Promise<BirthdayPhoto[]> {
  // Vercel serverless filesystem (/var/task) is read-only; keep compressed data URLs
  if (IS_VERCEL) {
    return photos
      .filter((item) => Boolean(item.dataUrl))
      .map((item) => ({
        id: item.id,
        url: item.dataUrl,
        line: item.line?.trim() || "Thinking of you today 💙",
      }));
  }

  const folder = path.join(LOCAL_UPLOADS_DIR, slug);
  await fs.mkdir(folder, { recursive: true });

  const saved: BirthdayPhoto[] = [];
  for (let i = 0; i < photos.length; i++) {
    const item = photos[i];
    const decoded = parseDataUrl(item.dataUrl);
    if (decoded) {
      const filename = `photo-${i + 1}-${Date.now()}.${decoded.ext}`;
      await fs.writeFile(path.join(folder, filename), decoded.buffer);
      saved.push({
        id: item.id,
        url: `/uploads/${slug}/${filename}`,
        line: item.line?.trim() || "Thinking of you today 💙",
      });
    } else if (item.dataUrl.startsWith("/") || item.dataUrl.startsWith("http")) {
      saved.push({
        id: item.id,
        url: item.dataUrl,
        line: item.line?.trim() || "Thinking of you today 💙",
      });
    }
  }
  return saved;
}

async function resolveSongLocally(
  slug: string,
  prefix: string,
  input: CreateBirthdayPayload["song1"],
  fallbackUrl: string
): Promise<BirthdaySong> {
  if (input.mode === "youtube" && input.youtubeId) {
    return {
      mode: "youtube",
      title: input.title.trim() || "Birthday Song",
      artist: input.artist.trim(),
      url: "",
      youtubeId: input.youtubeId,
    };
  }

  const trimmed = input.audioSource.trim();
  if (!trimmed) {
    return {
      mode: "audio",
      title: input.title.trim() || "Birthday Melody",
      artist: input.artist.trim(),
      url: fallbackUrl,
    };
  }

  const decoded = parseDataUrl(trimmed);
  if (decoded && !IS_VERCEL) {
    const folder = path.join(LOCAL_UPLOADS_DIR, slug);
    await fs.mkdir(folder, { recursive: true });
    const filename = `${prefix}-${Date.now()}.${decoded.ext}`;
    await fs.writeFile(path.join(folder, filename), decoded.buffer);
    return {
      mode: "audio",
      title: input.title.trim() || "Birthday Song",
      artist: input.artist.trim(),
      url: `/uploads/${slug}/${filename}`,
    };
  }

  return {
    mode: "audio",
    title: input.title.trim() || "Birthday Song",
    artist: input.artist.trim(),
    url: trimmed,
  };
}

async function savePhotosToSupabase(
  supabase: SupabaseClient,
  slug: string,
  photos: CreateBirthdayPayload["photos"]
): Promise<BirthdayPhoto[]> {
  const saved: BirthdayPhoto[] = [];
  for (let i = 0; i < photos.length; i++) {
    const item = photos[i];
    const decoded = parseDataUrl(item.dataUrl);
    if (decoded) {
      const objectPath = `${slug}/photo-${i + 1}-${Date.now()}.${decoded.ext}`;
      const { error } = await supabase.storage
        .from(SUPABASE_PHOTO_BUCKET)
        .upload(objectPath, decoded.buffer, {
          contentType: decoded.mime,
          upsert: true,
        });
      if (error) {
        throw new Error(`Failed to upload photo ${i + 1}: ${error.message}`);
      }
      const { data: pub } = supabase.storage
        .from(SUPABASE_PHOTO_BUCKET)
        .getPublicUrl(objectPath);
      saved.push({
        id: item.id,
        url: pub.publicUrl,
        line: item.line?.trim() || "Thinking of you today 💙",
      });
    } else if (item.dataUrl.startsWith("/") || item.dataUrl.startsWith("http")) {
      saved.push({
        id: item.id,
        url: item.dataUrl,
        line: item.line?.trim() || "Thinking of you today 💙",
      });
    }
  }
  return saved;
}

async function resolveSongToSupabase(
  supabase: SupabaseClient,
  slug: string,
  prefix: string,
  input: CreateBirthdayPayload["song1"],
  fallbackUrl: string
): Promise<BirthdaySong> {
  if (input.mode === "youtube" && input.youtubeId) {
    return {
      mode: "youtube",
      title: input.title.trim() || "Birthday Song",
      artist: input.artist.trim(),
      url: "",
      youtubeId: input.youtubeId,
    };
  }

  const trimmed = input.audioSource.trim();
  if (!trimmed) {
    return {
      mode: "audio",
      title: input.title.trim() || "Birthday Melody",
      artist: input.artist.trim(),
      url: fallbackUrl,
    };
  }

  const decoded = parseDataUrl(trimmed);
  if (decoded) {
    const objectPath = `${slug}/${prefix}-${Date.now()}.${decoded.ext}`;
    const { error } = await supabase.storage
      .from(SUPABASE_AUDIO_BUCKET)
      .upload(objectPath, decoded.buffer, {
        contentType: decoded.mime,
        upsert: true,
      });
    if (error) {
      throw new Error(`Failed to upload ${prefix}: ${error.message}`);
    }
    const { data: pub } = supabase.storage
      .from(SUPABASE_AUDIO_BUCKET)
      .getPublicUrl(objectPath);
    return {
      mode: "audio",
      title: input.title.trim() || "Birthday Song",
      artist: input.artist.trim(),
      url: pub.publicUrl,
    };
  }

  return {
    mode: "audio",
    title: input.title.trim() || "Birthday Song",
    artist: input.artist.trim(),
    url: trimmed,
  };
}

interface SupabaseRow {
  id: string;
  slug: string;
  theme_id: string;
  name: string;
  nickname: string;
  dob: string;
  age_turning: number;
  relationship: string;
  sender_name: string;
  photos: BirthdayPhoto[];
  song1: BirthdaySong;
  song2: BirthdaySong;
  letter_content: string;
  message2: string;
  message2_images: string[] | null;
  cake_flavours: [string, string];
  closing_wish: string;
  closing_from: string;
  pin_hash: string;
  created_at: string;
}

function mapSupabaseRow(row: SupabaseRow): BirthdayRecord {
  const flavours: [string, string] =
    Array.isArray(row.cake_flavours) && row.cake_flavours.length >= 2
      ? [row.cake_flavours[0], row.cake_flavours[1]]
      : ["Chocolate", "Mango"];

  return {
    id: row.id,
    slug: row.slug,
    themeId: normalizeThemeId(row.theme_id),
    name: row.name,
    nickname: row.nickname || "",
    dob: row.dob,
    ageTurning: row.age_turning,
    relationship: row.relationship,
    senderName: row.sender_name,
    photos: Array.isArray(row.photos) ? row.photos : [],
    song1: row.song1 ?? {
      mode: "audio",
      title: "Sunflower Lullaby",
      artist: "",
      url: "/api/demo-audio",
    },
    song2: row.song2 ?? {
      mode: "audio",
      title: "Lotus Moonlight",
      artist: "",
      url: "/api/demo-audio?variant=lotus",
    },
    letterContent: row.letter_content || "",
    message2: row.message2 || "",
    message2Images: Array.isArray(row.message2_images)
      ? row.message2_images
      : [],
    cakeFlavours: flavours,
    closingWish: row.closing_wish || "Happy Birthday, my love",
    closingFrom: row.closing_from || row.sender_name,
    pinHash: row.pin_hash,
    createdAt: row.created_at,
  };
}

export async function getBirthdayBySlug(
  slug: string
): Promise<BirthdayRecord | null> {
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { data, error } = await supabase
      .from("birthdays")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      throw new Error(`Database error: ${error.message}`);
    }
    if (data) {
      return mapSupabaseRow(data as SupabaseRow);
    }

    if (slug === DEMO_SLUG) {
      const demo = buildDemoBirthday();
      const { error: insertErr } = await supabase.from("birthdays").insert({
        id: demo.id,
        slug: demo.slug,
        theme_id: demo.themeId,
        name: demo.name,
        nickname: demo.nickname,
        dob: demo.dob,
        age_turning: demo.ageTurning,
        relationship: demo.relationship,
        sender_name: demo.senderName,
        photos: demo.photos,
        song1: demo.song1,
        song2: demo.song2,
        letter_content: demo.letterContent,
        message2: demo.message2,
        message2_images: demo.message2Images,
        cake_flavours: demo.cakeFlavours,
        closing_wish: demo.closingWish,
        closing_from: demo.closingFrom,
        pin_hash: demo.pinHash,
      });
      if (!insertErr) return demo;
    }
    return null;
  }

  const records = await readLocalRecords();
  const found = records.find((r) => r.slug === slug);
  if (found) return found;

  if (slug === DEMO_SLUG) {
    const demo = buildDemoBirthday();
    records.push(demo);
    await writeLocalRecords(records);
    return demo;
  }
  return null;
}

export async function createBirthday(
  payload: CreateBirthdayPayload
): Promise<{ slug: string; storageMode: "supabase" | "ephemeral-tmp" | "local" }> {
  const pinHash = await hashPassword(payload.pin);
  const supabase = getSupabaseAdmin();
  const themeId = normalizeThemeId(payload.themeId);

  let slug = generateSlug(6);

  if (supabase) {
    for (let attempt = 0; attempt < 5; attempt++) {
      const { data } = await supabase
        .from("birthdays")
        .select("slug")
        .eq("slug", slug)
        .maybeSingle();
      if (!data) break;
      slug = generateSlug(6);
    }

    const uploadedPhotos = await savePhotosToSupabase(
      supabase,
      slug,
      payload.photos
    );
    const song1 = await resolveSongToSupabase(
      supabase,
      slug,
      "song1",
      payload.song1,
      "/api/demo-audio"
    );
    const song2 = await resolveSongToSupabase(
      supabase,
      slug,
      "song2",
      payload.song2,
      "/api/demo-audio?variant=lotus"
    );
    const savedMsg2Photos = await savePhotosToSupabase(
      supabase,
      slug,
      payload.message2Images.map((dataUrl, i) => ({
        id: `msg2-${i + 1}`,
        dataUrl,
        line: "",
      }))
    );

    const { error } = await supabase.from("birthdays").insert({
      slug,
      theme_id: themeId,
      name: payload.details.name.trim(),
      nickname: payload.details.nickname.trim(),
      dob: payload.details.dob,
      age_turning: payload.details.ageTurning,
      relationship: payload.details.relationship.trim(),
      sender_name: payload.details.senderName.trim(),
      photos: uploadedPhotos,
      song1,
      song2,
      letter_content: payload.letterContent.trim(),
      message2: payload.message2.trim(),
      message2_images: savedMsg2Photos.map((p) => p.url),
      cake_flavours: payload.cakeFlavours,
      closing_wish: payload.closingWish.trim() || "Happy Birthday, my love",
      closing_from:
        payload.closingFrom.trim() || payload.details.senderName.trim(),
      pin_hash: pinHash,
    });

    if (error) {
      throw new Error(`Failed to save birthday: ${error.message}`);
    }
    return { slug, storageMode: "supabase" };
  }

  const records = await readLocalRecords();
  while (records.some((r) => r.slug === slug)) {
    slug = generateSlug(6);
  }

  const uploadedPhotos = await savePhotosLocally(slug, payload.photos);
  const song1 = await resolveSongLocally(
    slug,
    "song1",
    payload.song1,
    "/api/demo-audio"
  );
  const song2 = await resolveSongLocally(
    slug,
    "song2",
    payload.song2,
    "/api/demo-audio?variant=lotus"
  );
  const savedMsg2Photos = await savePhotosLocally(
    slug,
    payload.message2Images.map((dataUrl, i) => ({
      id: `msg2-${i + 1}`,
      dataUrl,
      line: "",
    }))
  );

  const newRecord: BirthdayRecord = {
    id: crypto.randomUUID(),
    slug,
    themeId,
    name: payload.details.name.trim(),
    nickname: payload.details.nickname.trim(),
    dob: payload.details.dob,
    ageTurning: payload.details.ageTurning,
    relationship: payload.details.relationship.trim(),
    senderName: payload.details.senderName.trim(),
    photos: uploadedPhotos,
    song1,
    song2,
    letterContent: payload.letterContent.trim(),
    message2: payload.message2.trim(),
    message2Images: savedMsg2Photos.map((p) => p.url),
    cakeFlavours: payload.cakeFlavours,
    closingWish: payload.closingWish.trim() || "Happy Birthday, my love",
    closingFrom: payload.closingFrom.trim() || payload.details.senderName.trim(),
    pinHash,
    createdAt: new Date().toISOString(),
  };

  records.push(newRecord);
  await writeLocalRecords(records);
  return {
    slug,
    storageMode: IS_VERCEL ? "ephemeral-tmp" : "local",
  };
}

export function toLockMetadata(
  slug: string,
  record: BirthdayRecord | null
): BirthdayLockMetadata {
  if (!record) {
    return {
      slug,
      exists: false,
      themeId: "sky-blue",
    };
  }
  return {
    slug: record.slug,
    exists: true,
    themeId: record.themeId,
  };
}

export function stripPasswordHash(
  record: BirthdayRecord
): BirthdayUnlockedData {
  const { pinHash: _omitted, ...safe } = record;
  void _omitted;
  return safe;
}

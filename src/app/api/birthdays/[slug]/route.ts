import { NextResponse } from "next/server";
import { isSlugUnlocked } from "@/lib/auth";
import {
  getBirthdayBySlug,
  stripPasswordHash,
  toLockMetadata,
} from "@/lib/db";

export async function GET(
  _request: Request,
  context: { params: { slug: string } }
) {
  try {
    const { slug } = context.params;
    const record = await getBirthdayBySlug(slug);

    if (!record) {
      return NextResponse.json(
        { unlocked: false, metadata: toLockMetadata(slug, null) },
        { status: 404 }
      );
    }

    const unlocked = isSlugUnlocked(slug);
    if (!unlocked) {
      return NextResponse.json({
        unlocked: false,
        metadata: toLockMetadata(slug, record),
      });
    }

    return NextResponse.json({
      unlocked: true,
      data: stripPasswordHash(record),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not load surprise.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

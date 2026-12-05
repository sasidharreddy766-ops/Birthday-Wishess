import { NextResponse } from "next/server";

/**
 * Synthesizes soft, playable PCM WAV music-box melodies so demo Song 1 and
 * Song 2 work immediately via Howler.js without external MP3 dependencies.
 */
function buildMusicBoxWav(variant: "sunflower" | "lotus"): Buffer {
  const sampleRate = 22050;
  const notes: Array<[number, number]> =
    variant === "lotus"
      ? [
          // Dreamy romantic arpeggio in C major
          [329.63, 0.5],
          [392.0, 0.5],
          [523.25, 0.75],
          [493.88, 0.5],
          [440.0, 0.5],
          [392.0, 0.9],
          [349.23, 0.5],
          [440.0, 0.5],
          [523.25, 0.75],
          [493.88, 0.5],
          [392.0, 0.5],
          [329.63, 1.0],
          [293.66, 0.5],
          [349.23, 0.5],
          [440.0, 0.75],
          [392.0, 0.5],
          [329.63, 0.5],
          [261.63, 1.15],
        ]
      : [
          // Soft Happy Birthday chime in F major
          [261.63, 0.35],
          [261.63, 0.25],
          [293.66, 0.55],
          [261.63, 0.55],
          [349.23, 0.55],
          [329.63, 0.95],
          [261.63, 0.35],
          [261.63, 0.25],
          [293.66, 0.55],
          [261.63, 0.55],
          [392.0, 0.55],
          [349.23, 0.95],
          [261.63, 0.35],
          [261.63, 0.25],
          [523.25, 0.55],
          [440.0, 0.55],
          [349.23, 0.55],
          [329.63, 0.55],
          [293.66, 0.95],
          [466.16, 0.35],
          [466.16, 0.25],
          [440.0, 0.55],
          [349.23, 0.55],
          [392.0, 0.55],
          [349.23, 1.15],
        ];

  const totalSamples = notes.reduce(
    (sum, [, dur]) => sum + Math.floor(dur * sampleRate),
    0
  );
  const dataSize = totalSamples * 2;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  let offset = 44;
  for (const [freq, dur] of notes) {
    const count = Math.floor(dur * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const attack = Math.min(1, t / 0.025);
      const decay = Math.exp(-3.2 * t);
      const wave =
        Math.sin(2 * Math.PI * freq * t) * 0.72 +
        Math.sin(2 * Math.PI * freq * 2 * t) * 0.18;
      const sample = Math.max(
        -32767,
        Math.min(32767, Math.round(wave * attack * decay * 14000))
      );
      buffer.writeInt16LE(sample, offset);
      offset += 2;
    }
  }

  return buffer;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const variant =
    searchParams.get("variant") === "lotus" ? "lotus" : "sunflower";
  const wav = buildMusicBoxWav(variant);

  return new NextResponse(new Uint8Array(wav), {
    status: 200,
    headers: {
      "Content-Type": "audio/wav",
      "Content-Length": String(wav.byteLength),
      "Cache-Control": "public, max-age=86400",
    },
  });
}

/**
 * 30 Romantic, Melodious & Cute Pickup Lines.
 * Used for admin auto-suggest, flipbook captions, and old-paper letter corners.
 */
export const ROMANTIC_PICKUP_LINES: string[] = [
  "You're my favourite notification 💌",
  "Every love song suddenly makes sense when I think of you 🎶",
  "If smiles were melodies, yours would top every chart 💙",
  "You're the sunshine my cloudy days were waiting for 🌻",
  "Even the stars take a break to look at you ✨",
  "My heart skips a beat, but it always lands on you 💓",
  "You turned my ordinary days into my favourite song 🎵",
  "Roses are red, sky is blue, every happy memory has you 🌹",
  "Like a lotus in the rain, you make everything more beautiful 🪷",
  "Birthdays come once a year, but you make me smile every day 🎂",
  // 20 additional sweet, melodious & slightly funny lines
  "Are you a chorus? Because I can't get you out of my head 🎧💖",
  "Do you have a map? I keep getting lost in your cute laugh 🗺️🥹",
  "If kisses were raindrops, I'd send you a whole monsoon 😘🌧️",
  "You're sweeter than the corner piece with extra frosting 🍰✨",
  "My favourite place in the world is right next to you 🫶💙",
  "Even coffee gets jealous of how warm you make my mornings ☕💛",
  "You had me at hello, and you keep me at every silly joke 😂💓",
  "If I had a flower for every time you made me smile, I'd own a sunflower field 🌻",
  "You're the plot twist my life never knew it needed 📖💫",
  "Careful—your smile is officially brighter than my screen brightness ☀️😄",
  "We go together like mangoes and summer afternoons 🥭💛",
  "Every photo of you belongs in a museum of cuteness 🖼️🐱",
  "You're proof that magic doesn't need a wand—just your laugh ✨",
  "My heart has one playlist and every track is named after you 🎶💗",
  "Are you Wi-Fi? Because I feel an instant connection every time you're near 📶😘",
  "Even on mute, your eyes say a thousand sweet things 👀💙",
  "You make growing older look effortlessly adorable 🎈💖",
  "If I could pause time, I'd press pause on every moment with you ⏸️💕",
  "Not to be dramatic, but even baby kittens think you're the cutest 🐾🩷",
  "No matter the season, my heart always blooms toward you 🪷🌻",
];

/**
 * Picks a romantic line that hasn't been used in `usedLines` yet,
 * rotating cleanly through the full 30-line library.
 */
export function pickUnusedLine(usedLines: string[]): string {
  const usedSet = new Set(usedLines.map((l) => l.trim()));
  const available = ROMANTIC_PICKUP_LINES.filter((line) => !usedSet.has(line));
  const pool = available.length > 0 ? available : ROMANTIC_PICKUP_LINES;
  return pool[Math.floor(Math.random() * pool.length)];
}

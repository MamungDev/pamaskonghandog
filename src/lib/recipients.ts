export type Recipient = { slug: string; name: string; greeting: string; dateLabel: string };

// Keep letters in this server-only module. Pages receive only public greeting data.
const recipients: Record<string, Recipient & { letter: string }> = {
  robbie: {
    slug: "robbie", name: "Robbie", greeting: "I hope you don't mind taking this a little too extra :3", dateLabel: "Christmas Day, 2026",
    letter: "Dear Robbie,\n\nMay this Christmas bring you the kind of quiet joy that stays long after the lights come down. Thank you for being you, and for making the ordinary days feel a little brighter.\n\nWith all my love,\nYour Secret Santa",
  },
  friend: {
    slug: "friend", name: "Friend", greeting: "There’s a little Christmas magic with your name on it.", dateLabel: "Christmas Day, 2026",
    letter: "Dear Friend,\n\nWishing you a season full of warmth, laughter, and lovely surprises. I hope you feel celebrated today and every day.\n\nWith love,\nYour Secret Santa",
  },
};

export function getRecipient(slug: string): Recipient | null {
  const recipient = recipients[slug.toLowerCase()];
  if (!recipient) return null;
  const { letter: _privateLetter, ...publicRecipient } = recipient;
  return publicRecipient;
}

export function getPrivateLetter(slug: string): string | null {
  return recipients[slug.toLowerCase()]?.letter ?? null;
}

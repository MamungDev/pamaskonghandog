"use client";

import { useCallback, useEffect, useState } from "react";
import { UNLOCK_AT } from "@/lib/unlock";

export type ExperiencePhase = "sealed" | "opening" | "envelope" | "letter";

export function useExperienceState(preview: boolean) {
  const [phase, setPhase] = useState<ExperiencePhase>("sealed");
  const [now, setNow] = useState(() => Date.now());
  const [letter, setLetter] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const unlocked = preview || now >= UNLOCK_AT;

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const fetchLetter = useCallback(async (slug: string) => {
    setError(null);
    try {
      const response = await fetch(`/api/letter/${encodeURIComponent(slug)}${preview ? "?preview=1" : ""}`, { cache: "no-store" });
      if (!response.ok) throw new Error(response.status === 403 ? "The letter is still sealed. Please come back on Christmas Day." : "The letter could not be opened.");
      const data = await response.json() as { letter: string };
      setLetter(data.letter);
      setPhase("letter");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong.");
    }
  }, [preview]);

  return { phase, setPhase, now, unlocked, letter, error, fetchLetter };
}

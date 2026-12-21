"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Recipient } from "@/lib/recipients";
import { UNLOCK_AT } from "@/lib/unlock";
import { useExperienceState } from "./useExperienceState";
import { WebGLBoundary } from "./WebGLBoundary";

const GiftScene = dynamic(() => import("./GiftScene").then((mod) => mod.GiftScene), {
  ssr: false,
  loading: () => <div className="absolute inset-0 grid place-items-center text-sm tracking-[0.24em] text-[#e7c98b]/60">SETTING THE SCENE…</div>,
});

function formatCountdown(milliseconds: number) {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000));
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remaining = seconds % 60;
  return { days, hours, minutes, seconds: remaining };
}

function Countdown({ now }: { now: number }) {
  const { days, hours, minutes, seconds } = formatCountdown(UNLOCK_AT - now);
  const values = [[days, "DAYS"], [hours, "HRS"], [minutes, "MIN"], [seconds, "SEC"]] as const;
  return <div className="flex gap-4 sm:gap-6" aria-label={`${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds until Christmas`}>
    {values.map(([value, label]) => <div key={label} className="min-w-10 text-center"><div className="font-display text-2xl tabular-nums text-[#f7ecd4] sm:text-3xl">{String(value).padStart(2, "0")}</div><div className="mt-1 text-[9px] tracking-[0.2em] text-[#e7c98b]/65">{label}</div></div>)}
  </div>;
}

function SceneFallback() {
  return <div className="absolute inset-0 flex items-center justify-center px-8 text-center"><div className="max-w-sm rounded-full border border-[#e7c98b]/30 bg-[#163a32]/75 px-6 py-5 text-sm leading-6 text-[#f6f0e5]/80">The 3D scene isn’t available in this browser. You can still open your Christmas letter below.</div></div>;
}

export function GiftExperience({ recipient, preview }: { recipient: Recipient; preview: boolean }) {
  const { phase, setPhase, now, unlocked, letter, error, fetchLetter } = useExperienceState(preview);
  const [soundOn, setSoundOn] = useState(true);
  const musicRef = useRef<HTMLAudioElement>(null);
  const playRequest = useRef(0);
  const userMuted = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const envelopeReady = useCallback(() => setPhase("envelope"), [setPhase]);
  const playMusic = useCallback(async (userInitiated = false) => {
    const music = musicRef.current;
    if (!music) return;
    const request = ++playRequest.current;
    try {
      music.volume = 0.32;
      await music.play();
      if (request === playRequest.current) setSoundOn(true);
    } catch {
      if (request === playRequest.current && userInitiated) setSoundOn(false);
    }
  }, []);

  useEffect(() => {
    void playMusic();
  }, [playMusic]);

  useEffect(() => {
    const resumeMusic = () => {
      const music = musicRef.current;
      if (userMuted.current || !music?.paused) return;
      void playMusic();
    };
    const resumeWhenVisible = () => {
      if (document.visibilityState === "visible") resumeMusic();
    };
    window.addEventListener("pointerdown", resumeMusic, true);
    window.addEventListener("keydown", resumeMusic);
    document.addEventListener("visibilitychange", resumeWhenVisible);
    return () => {
      window.removeEventListener("pointerdown", resumeMusic, true);
      window.removeEventListener("keydown", resumeMusic);
      document.removeEventListener("visibilitychange", resumeWhenVisible);
    };
  }, [playMusic]);

  const toggleSound = useCallback(async () => {
    const music = musicRef.current;
    if (!music) return;
    if (soundOn) {
      userMuted.current = true;
      playRequest.current += 1;
      music.pause();
      music.currentTime = 0;
      setSoundOn(false);
      return;
    }
    userMuted.current = false;
    await playMusic(true);
  }, [playMusic, soundOn]);
  const openGift = useCallback(() => {
    if (!unlocked || phase !== "sealed") return;
    if (!soundOn && !userMuted.current) void playMusic();
    setPhase("opening");
  }, [phase, playMusic, setPhase, soundOn, unlocked]);
  const revealLetter = useCallback(() => {
    if (!unlocked || phase !== "envelope") return;
    void fetchLetter(recipient.slug);
  }, [fetchLetter, phase, recipient.slug, unlocked]);

  return <main className="relative isolate min-h-[100svh] overflow-hidden bg-[radial-gradient(ellipse_at_48%_44%,#285143_0%,#173b32_44%,#0c261f_100%)]">
    <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#e7c98b 0.7px, transparent 0.7px)", backgroundSize: "30px 30px", maskImage: "linear-gradient(to bottom, transparent, black 28%, black 80%, transparent)" }} />
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 sm:px-10 sm:py-8">
      <a className="font-display text-[11px] tracking-[0.32em] text-[#e7c98b] sm:text-xs" href="#home">W · I · T</a>
      <div className="flex items-center gap-4">
        <button onClick={() => void toggleSound()} className="rounded-full border border-[#e7c98b]/25 p-2.5 text-[#f6f0e5]/70 transition hover:border-[#e7c98b]/70 hover:text-[#f6f0e5]" aria-pressed={soundOn} aria-label={soundOn ? "Turn music off" : "Turn music on"}>
          {soundOn ? <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M11.536 14.01A8.47 8.47 0 0 0 14.026 8a8.47 8.47 0 0 0-2.49-6.01l-.708.707A7.48 7.48 0 0 1 13.025 8c0 2.071-.84 3.946-2.197 5.303z" />
            <path d="M10.121 12.596A6.48 6.48 0 0 0 12.025 8a6.48 6.48 0 0 0-1.904-4.596l-.707.707A5.48 5.48 0 0 1 11.025 8a5.48 5.48 0 0 1-1.61 3.89z" />
            <path d="M8.707 11.182A4.5 4.5 0 0 0 10.025 8a4.5 4.5 0 0 0-1.318-3.182L8 5.525A3.5 3.5 0 0 1 9.025 8 3.5 3.5 0 0 1 8 10.475zM6.717 3.55A.5.5 0 0 1 7 4v8a.5.5 0 0 1-.812.39L3.825 10.5H1.5A.5.5 0 0 1 1 10V6a.5.5 0 0 1 .5-.5h2.325l2.363-1.89a.5.5 0 0 1 .529-.06" />
          </svg> : <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M6.717 3.55A.5.5 0 0 1 7 4v8a.5.5 0 0 1-.812.39L3.825 10.5H1.5A.5.5 0 0 1 1 10V6a.5.5 0 0 1 .5-.5h2.325l2.363-1.89a.5.5 0 0 1 .529-.06m7.137 2.096a.5.5 0 0 1 0 .708L12.207 8l1.647 1.646a.5.5 0 0 1-.708.708L11.5 8.707l-1.646 1.647a.5.5 0 0 1-.708-.708L10.793 8 9.146 6.354a.5.5 0 1 1 .708-.708L11.5 7.293l1.646-1.647a.5.5 0 0 1 .708 0" />
          </svg>}
        </button>
      </div>
    </header>

    <section id="home" className="relative mx-auto grid min-h-[100svh] max-w-[1440px] grid-cols-1 items-center px-6 pb-12 pt-24 sm:px-10 lg:grid-cols-[0.88fr_1.12fr] lg:px-16 lg:pb-8 lg:pt-20">
      <div className="relative z-10 order-2 mx-auto w-full max-w-[500px] pb-8 text-center lg:order-1 lg:mx-0 lg:pb-0 lg:text-left">
        <div className="mb-7 flex items-center justify-center gap-3 text-[10px] tracking-[0.32em] text-[#e7c98b] lg:justify-start"><span className="h-px w-8 bg-[#e7c98b]/60" /> A LITTLE CHRISTMAS MAGIC</div>
        <h1 className="font-display text-[clamp(3.7rem,8.2vw,7.8rem)] font-normal leading-[0.84] tracking-[-0.055em] text-[#f6f0e5]">Sorry, wati ka muna<br /><em className="font-normal text-[#e8cc91]">till christmas hehe</em></h1>
        <div className="mx-auto my-8 h-px w-16 bg-[#e7c98b]/50 lg:mx-0" />
        <p className="font-display text-xl text-[#f6f0e5]/90 sm:text-2xl">For {recipient.name}</p>
        <p className="mx-auto mt-3 max-w-[360px] text-sm leading-7 text-[#d8dfd5]/70 lg:mx-0">{recipient.greeting}</p>

        <div className="mt-9">
          {unlocked ? <button onClick={openGift} disabled={phase !== "sealed"} className="group relative inline-flex items-center gap-4 rounded-full border border-[#e7c98b]/60 bg-[#e7c98b] px-7 py-4 text-[11px] font-semibold tracking-[0.2em] text-[#163a32] shadow-[0_10px_40px_#0003] transition hover:-translate-y-0.5 hover:bg-[#f1dca7] disabled:cursor-default disabled:opacity-60">
            {phase === "sealed" ? "UNWRAP YOUR GIFT" : phase === "opening" ? "A LITTLE MAGIC…" : "GIFT UNWRAPPED"}<span aria-hidden className="text-base transition-transform group-hover:translate-x-1">→</span>
          </button> : <div className="inline-flex flex-col items-center gap-4 lg:items-start"><p className="text-[10px] tracking-[0.22em] text-[#e7c98b]">YOUR LETTER OPENS IN</p><Countdown now={now} /><p className="text-xs text-[#f6f0e5]/50">{recipient.dateLabel} · 12:00 AM Taipei time</p></div>}
          {preview && <p className="mt-3 text-[10px] tracking-[0.17em] text-[#e7c98b]/60">DEVELOPMENT PREVIEW</p>}
        </div>

        {phase === "envelope" && <div className="mt-7 animate-[fade-in_.5s_ease-out]">
          <p className="mb-3 font-display text-lg text-[#f6f0e5]">A note, just for you.</p>
          <button onClick={revealLetter} className="rounded-full border border-[#e7c98b]/45 px-6 py-3 text-[10px] tracking-[0.2em] text-[#f6f0e5] transition hover:bg-[#e7c98b]/10">OPEN YOUR LETTER <span aria-hidden>↗</span></button>
        </div>}
        {phase === "letter" && letter && <article className="mx-auto mt-5 max-w-[440px] rounded-sm border border-[#dbc899]/50 bg-[#f7f0df] p-6 text-left text-[#36443a] shadow-2xl sm:p-8 lg:mx-0">
          <div className="mb-5 text-center font-display text-sm italic text-[#a9343d]">A letter for {recipient.name}</div>
          <p className="whitespace-pre-line font-display text-[15px] leading-7">{letter}</p>
        </article>}
        {error && <p role="alert" className="mt-4 text-sm text-[#f0a9a4]">{error}</p>}
      </div>

      <div className={`scene-canvas relative order-1 mx-auto h-[42svh] min-h-[300px] w-full max-w-[700px] transition-all duration-1000 sm:h-[52svh] lg:order-2 lg:h-[82svh] lg:min-h-[580px] ${phase === "letter" ? "lg:scale-[0.94]" : ""} ${reducedMotion ? "!transition-none" : ""}`}>
        <div className="pointer-events-none absolute inset-x-[10%] bottom-[12%] h-[24%] rounded-[50%] bg-[#080f0d]/45 blur-3xl" />
        <WebGLBoundary fallback={<SceneFallback />}><GiftScene phase={phase} onEnvelopeReady={envelopeReady} recipientName={recipient.name} /></WebGLBoundary>
      </div>
    </section>
    <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center pb-4 text-[9px] tracking-[0.24em] text-[#f6f0e5]/30 sm:pb-6">MADE WITH A LITTLE EXTRA MAGIC · 2026</footer>
    <audio ref={musicRef} src="/audio/Tales-of-the-snowy-mountain.mp3" loop preload="none" aria-hidden="true" />
  </main>;
}

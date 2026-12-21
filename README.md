# Wrapped in Time

A personalized Christmas letter experience built with Next.js, React Three Fiber, Three.js, Drei, GSAP, and Tailwind CSS.

## Run locally

```sh
npm install
npm run dev
```

Visit `http://localhost:3000/robbie`. Development preview is available at `/robbie?preview=1` and only works while Next.js runs in development mode.

## Add a recipient

Add a record to `src/lib/recipients.ts`. The `greeting` and other display fields are sent to the browser; `letter` stays in the server module and is returned by `/api/letter/[slug]` only when the server-side unlock check passes. The current unlock instant is midnight on December 25, 2026 in Taipei time (`src/lib/unlock.ts`).

## Project structure

- `src/app/[recipient]`: personalized server-rendered route
- `src/app/api/letter/[slug]`: server-side letter unlock endpoint
- `src/components/experience/GiftParts.tsx`: reusable procedural Three.js geometry
- `src/components/experience/GiftScene.tsx`: scene composition, GSAP animation timeline, and camera controller
- `src/components/experience/GiftExperience.tsx`: UI, countdown, audio toggle, and interaction surface
- `src/components/experience/useExperienceState.ts`: client experience state and letter request

The procedural scene uses independent groups for the gift, lid, ribbon, envelope flap, and letter so each can later be replaced by GLB assets.

The optional music control plays the looping track at `public/audio/winter-theme.mp3` and attempts playback on page load. Browsers that block audible autoplay start it on the visitor's first gift interaction unless they muted it.

## Checks

```sh
npm run typecheck
npm run build
```

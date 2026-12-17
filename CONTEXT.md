# Returns Department — 2026

## Concept

A fictional 1980s returns terminal accepts one collective request to return four unfortunate experiences from 2026. It treats the request as routine paperwork and prints a bureaucratic rejection. The PROCESS key starts the print and clears a completed receipt on reprint.

```text
RETURNS DEPARTMENT
EST. 2026

RETURN REQUEST #0001

1. OVERTHINKING       ×1
2. EXISTENTIAL CRISIS ×1
3. JOB MARKET         ×1
4. BAD DECISIONS      ×1

REASON: DID NOT ORDER.

RETURN DENIED

ALL CHARACTER DEVELOPMENT
IS NON-REFUNDABLE.

THANK YOU FOR YOUR PATIENCE.
```

## Visual direction

The approved [Nano Banana master](src/assets/printer-master.jpeg) is the original 2720 × 1530 JPEG. Preserve the hardware design, proportions, lighting, texture and muted olive-grey surroundings. The reference evokes premium 1980s Japanese industrial electronics through aged ivory plastic, a burgundy PROCESS key, a monochrome green LCD and restrained bureaucratic typography.

Align overlays to the photographed LCD, PROCESS key and indicator light. The navigation keys remain part of the photographed hardware. The receipt emerges from the existing front slot, curves gently downward and extends toward the viewer. Keep the text upright and readable, with the controls and LCD fully visible.

## Technical decisions

- Vite, React and TypeScript serve a single terminal screen. CSS aligns the controls and display to the master image. GSAP drives the paper feed and stamp, with CSS and SVG providing the paper, light and ink effects.
- Run `npm ci` and `npm run dev` locally. `npm run build` type-checks and emits `dist/`. `npm run preview` serves the production bundle at `/returns-department/`.
- GitHub Actions builds and deploys `dist/` to GitHub Pages from `main`. The Vite base is `/returns-department/`. In repository Settings → Pages, use GitHub Actions as the publishing source.

## Final capture

The eight-second square showcase starts with the ready terminal, follows one PROCESS press, and holds on the stamped receipt. Printing starts after 600 ms, feeds bottom-first for roughly 2.9 seconds, and ends with a burgundy impression.

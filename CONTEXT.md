# Returns Department — 2026

## Concept

A fictional 1980s returns terminal lets visitors try to return six unfortunate experiences from 2026. The machine treats each absurd request as routine paperwork and prints a bureaucratic rejection.

```text
RETURNS DEPARTMENT
EST. 2026

ITEM: OVERTHINKING
REASON: DID NOT ORDER

RETURN DENIED

All character development is non-refundable.
```

## Visual direction

The approved [Nano Banana master](src/assets/printer-master.jpeg) is the original 2720 × 1530 JPEG. Preserve the hardware design, proportions, lighting, texture and muted olive-grey surroundings. The reference evokes premium 1980s Japanese industrial electronics through aged ivory plastic, a burgundy PROCESS key, a monochrome green LCD and restrained bureaucratic typography.

Align overlays to the photographed LCD, navigation keys, PROCESS key and indicator light. The receipt emerges from the existing front slot, curves gently downward and extends toward the viewer. Keep the text upright and readable, with the controls and LCD fully visible. If the receipt needs more room, extend the background below the machine while keeping the hardware geometry intact.

## Technical decisions

- Vite, React and TypeScript serve one static screen. Use CSS and SVG for the LCD, paper, shadows and visual effects. Add GSAP when mechanical motion is implemented. No Three.js, backend or AI API.
- Run `npm ci` and `npm run dev` locally. `npm run build` type-checks and emits `dist/`. `npm run preview` serves the production bundle at `/returns-department/`.
- GitHub Actions builds and deploys `dist/` to GitHub Pages from `main`. The Vite base is `/returns-department/`. In repository Settings → Pages, use GitHub Actions as the publishing source.

## Implementation stages

1. **Foundation.** Create the repo, preserve the source image, and publish and verify the static placeholder.
2. **Terminal.** Align the overlays, write six requests and their rejection copy, and connect selection and PROCESS on one screen.
3. **Print.** Build one GSAP printing interaction and tune the slot reveal, paper curve and receipt readability.
4. **Polish and capture.** Verify alignment and legibility across viewport sizes and record a 5–10 second showcase.

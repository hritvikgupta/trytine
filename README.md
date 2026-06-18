# Perch — Landing Page

Marketing site for **Perch**: a second cursor that watches your screen, suggests help, and — on your say-so — takes over and finishes the task.

Two builds of the same page:

| Version | Path | Stack | Run |
|---|---|---|---|
| **TSX (professional)** | `./` | Vite + React + TypeScript, componentized | `npm install && npm run dev` |
| **JS (no build)** | `./js/index.html` | React + Babel via CDN, single file | open the file in a browser |

## TSX app

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build
```

### Structure

```
src/
├── main.tsx              app entry
├── App.tsx               composes the sections inside the centered frame
├── styles.css            resets, keyframes, hover utilities
├── content.ts            all copy + data (edit text here)
├── lib/
│   ├── theme.ts          colors + fonts (design tokens)
│   └── asciiCursor.ts    rasterizes the pointer polygon into ASCII art
├── hooks/
│   └── useTypewriter.ts  hero command-bar typing effect
└── components/
    ├── ui.tsx            shared primitives (Eyebrow, MockWindow, Step, …)
    ├── Logo.tsx  AsciiTexture.tsx
    ├── Hero.tsx  Demo.tsx  Modes.tsx  UseCases.tsx
    ├── Capabilities.tsx  Control.tsx  CTA.tsx  Footer.tsx
```

## Notes
- **Demo video:** drop `perch-demo.mp4` into `public/` (TSX) or next to `js/index.html` (JS).
- **Beta form:** the email submit currently just flips to the success state — wire `CTA.tsx` (`submit`) to your signup endpoint.
- The page uses `oklch()` colors and `aspect-ratio` (modern browsers).

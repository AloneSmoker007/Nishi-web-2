# ✨ Beautiful Tips & Tricks — what we added and why

Living notes on the visual polish techniques used in Nishi's Purple Universe.
Each technique was researched by reading real source code in famous **big and small**
repositories on both **GitHub and GitLab** (MagicUI registry components,
`oussamaelouragini/portfolio` r3f starfield, `gitlab.com/leisurelyleon/aurora`
WebGL-aurora landing, `ScriptingWithSaad/Glassmorphism-Landing-Page`, and more).

## Techniques in use

### 1. Blur-fade scroll reveal — `src/components/Reveal.tsx`
Sections "focus into existence" (`opacity 0→1`, `blur(6px)→0`, small `y` offset)
as they scroll into view. `once: true` + `amount: 0.2` so content never stays
hidden. Inspired by MagicUI `blur-fade.tsx` and aurora's `Reveal.tsx`.
Wraps: worlds, OT7, violet corner, music, memories, quest, wishes, letter, footer.

### 2. Animated gradient hero title
The hero line "made for you." is filled with a slowly sliding
fuchsia → violet → indigo gradient (`background-clip: text` + `bg-[300%]`
position animation). Inspired by MagicUI `animated-gradient-text.tsx`.

### 3. Purple-tinted glass panels — `.glass`
Frosted panels (`backdrop-filter: blur(12px) saturate(140%)`) on the Music Room
card and the final letter card, so the galaxy glows softly through them.
Tinted purple (not gray) per the Glassmorphism-Landing-Page study.

### 4. Shooting-star meteors — `src/components/Meteors.tsx`
CSS-animated star dots with gradient tails streak across the "Make a wish"
section — wish upon a shooting star. Inspired by MagicUI `meteors.tsx`.
Capped at 15 on screen; hidden entirely for reduced motion.

### 5. Shimmer CTA buttons — `.shimmer-btn`
A starlight streak slides across the main action buttons
("Tap to open your letter", "LET'S GO", "OPEN YOUR LETTER").
Inspired by MagicUI `shimmer-button.tsx`.

## Accessibility & mobile notes

- All infinite animations (gradient, meteors, shimmer) are disabled under
  `prefers-reduced-motion: reduce`; `Reveal` renders a plain wrapper then.
- Meteors live in a `pointer-events-none` layer — they can never block taps.
- Glass blur is capped at 12px and used on only 2 panels (GPU-friendly on phones).
- Tap targets stay ≥ 44px on the CTAs.

## Next candidates (from the research brief)

- Mouse-following "magic card" spotlight on memory cards (hover → tap fallback)
- Scroll-linked word-by-word letter reveal (shortened track on mobile)
- Lightweight canvas starfield on desktop only (behind `matchMedia`)

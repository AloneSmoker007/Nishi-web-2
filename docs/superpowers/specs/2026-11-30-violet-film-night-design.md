# Violet Film Night — Design Specification

**Date:** 2026-11-30  
**Target:** `AloneSmoker007/Nishi-web-2` only  
**Reference inspected:** TheGreeter shared birthday preview at `/generated/customize.html?view=vs7nuzc3to&_v=c`

## Intent

Turn Nishi's page into a recipient-first birthday film: a short cinematic opening, then a deliberately paced sequence of interactive moments. The user asked for the reference's complete recipient experience, while keeping the previous anti-goals: no Universe/galaxy world, star maps, quests, planets, or crowded navigation.

## Reference-derived experience

The inspected public preview uses this rhythm:
1. Welcome video with “tap anywhere to continue”.
2. Short countdown and a “surprise begins in” moment.
3. Explicit curtain-opening action.
4. Birthday hero.
5. A book that opens to reveal a personal wish.
6. Gallery strip and story chapter.
7. Wishes and a candle interaction.

The reference also describes music, photo memories, virtual cake/candles, rose-petal effects, fireworks, scratch cards, and responsive preview/editing. This build adopts recipient-facing ideas only; it does not copy TheGreeter's paid plan, creator dashboard, content, or artwork.

## Goals

- A scene-based, mobile-first birthday surprise with a strong opening and a satisfying finale.
- Deep plum, violet, pearl-white, lavender, and a restrained blush accent.
- Video-like motion: moving velvet curtains, spotlight, film grain, soft bokeh, floating petals, and smooth scene transitions.
- Keep the decorative PIN card as showmanship only. It is not a security boundary.
- Include an openable birthday-wishes book, photo gallery, story chapter, music player, hidden scratch reveal, wishes, interactive candles/cake, fireworks/heart effects, a typed letter, and tulip finale.
- Include English/Bangla copy switching for recipient-facing text.
- Preserve the existing project stack and original photos/audio. Do not invent personal photos or factual relationship memories.
- Keep music user-initiated; never force audio autoplay.

## Non-goals / anti-goals

- No Universe/galaxy/nebula/planet/star-map/quest/collectible theme.
- No unnecessary menu, dashboard, pricing screen, subscriptions, analytics, or public editor.
- No heavy Three.js scene or always-running 3D canvas.
- No auto-playing sound.
- No real authentication claim for the birthday PIN.
- No use of TheGreeter's copyrighted footage, copy, or branded assets.

## Visual direction (assistant-selected)

**“Violet Film Night”** — a dark, intimate theatre stage rather than outer space. A velvet-purple curtain frames a soft ivory/lavender-lit centre. Pearl-white type, a small blush accent, editorial serif headlines, handwritten signature, paper/book surfaces, and a few floating petals create contrast. The atmosphere should feel cinematic and warm, not like a generic galaxy template.

## Motion and performance

- Use existing React 19, Vite, Tailwind 4, and Framer Motion.
- Implement the opening as lightweight CSS/Framer Motion animation rather than a large remote MP4: animated curtain folds, spotlight, gentle film grain, and timed countdown. This keeps mobile loads small and avoids an unlicensed stock video.
- Use transforms/opacity for motion; respect `prefers-reduced-motion`.
- Avoid perpetual animation outside small decorative layers; pause or remove effects for reduced-motion users.
- Target iPhone-sized (320–430px), tablet, and desktop layouts.

## Recipient flow

1. Welcome Film — tap to start.
2. Countdown Moment — short visible countdown, with an accessible skip/continue action.
3. Curtain Reveal — user taps “Open the curtains”.
4. Decorative PIN — current birthday PIN interaction; clearly treated as a keepsake gate, not real security.
5. Birthday Hero — personal greeting and a subtle fireworks interaction.
6. Birthday Book — tap to open a heartfelt note.
7. Memory Gallery — current committed photo plus neutral placeholders until real photos are supplied.
8. Our Chapter — short neutral story copy, no fabricated shared-history claims.
9. Secret Scratch — reveal one hidden message.
10. Wishes and Candle Cake — reveal wishes and blow out candles with confetti.
11. Music — compact player, starts only on user tap.
12. Personal Letter — English/Bangla toggle, typing reveal, signature “With love, Your Bilal 💜”.
13. Flower Finale — tulip bouquet and soft falling petals, with a simple replay action.

## Constraints and risks

- Existing local audio files are already committed and can play on any device that visits the same hosted build; future arbitrary user uploads need shared cloud storage and a protected upload path, not browser-local object URLs.
- The source currently has no declared automated browser-test dependency. Add a small Node built-in contract test and validate actual interactions with the live Vercel preview browser.
- The Greeter preview uses a separate public view; its creator dashboard and payment features are not part of this recipient microsite.
- Keep production unchanged. Work only on the existing PR branch and verify the new preview before any merge.

## Acceptance criteria

- The complete scene flow is visible and works with tap/click and keyboard access.
- Countdown completes and can be skipped; curtain action reveals the PIN; correct PIN unlocks the site.
- Book and scratch reveal each work; the gallery opens photos; candle interaction extinguishes flames and triggers confetti; music plays/pauses/seeks only after user action; flower finale reveals.
- English/Bangla toggle updates the core recipient-facing copy.
- No Universe/galaxy/planet/star-map/quest UI is mounted.
- No console/runtime errors in the tested preview; build and contract test pass.
- Desktop and mobile previews do not horizontally overflow.

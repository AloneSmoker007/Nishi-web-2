# Violet Film Night Implementation Plan

> **For agentic workers:** Use the plan task-by-task. Tasks are ordered to keep each change independently checkable.

**Goal:** Build a complete, responsive birthday-film experience for Nishi, inspired by the recipient flow of the inspected TheGreeter demo.

**Architecture:** Keep the existing React/Vite app. Add a small scene-opening state machine, reusable recipient-facing interaction components, and a clean composition in `App.tsx`. Use Framer Motion/CSS transforms rather than a heavy 3D world or remote stock video.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, lucide-react, Node built-in test runner.

**Spec:** `docs/superpowers/specs/2026-11-30-violet-film-night-design.md`

## Global Constraints

- Only modify `AloneSmoker007/Nishi-web-2` on `design/dreamy-royal-background`.
- Keep original `Nishi-Purple-Universe` and `Nova-AI` repositories untouched.
- No Universe/galaxy/planet/star-map/quest/collectible UI.
- No paid video generation or copyrighted demo assets.
- No autoplay audio; use existing hosted audio files.
- PIN remains decorative only; do not represent it as real security.
- Respect `prefers-reduced-motion` and 320px+ mobile widths.

## Review Focus

- Countdown timer cleanup, skip action, and reduced-motion immediate transition.
- Curtain transition must not block taps or leave invisible overlays intercepting clicks.
- Mobile touch controls need at least 44px hit targets and no horizontal overflow.
- Music play errors must revert the UI to paused state; do not autoplay.
- User-supplied photo slots must not invent personal memories or display broken images.

---

### Task 1: Add the failing experience contract tests

**Files:**
- Create: `tests/experience-contract.test.mjs`
- Modify: `package.json` to expose `pnpm test`
- Modify: `.github/workflows/build.yml` to run tests before build

**Test behaviors:**
- App composes the opening, PIN, book, gallery, story, scratch, wishes/cake, music, letter, and flower finale.
- Removed Universe/galaxy/quest components are not mounted.
- Opening exposes welcome/countdown/open-curtain stages.
- Key interactive components expose stable accessible controls.
- CSS includes responsive and reduced-motion behavior.

**Verification:** GitHub Actions should fail the new contract tests before production components are implemented.

### Task 2: Implement cinematic opening state machine

**Files:**
- Create: `src/components/CinematicOpening.tsx`
- Modify: `src/App.tsx`

**Interface:**
- `CinematicOpening({ onComplete }: { onComplete: () => void })`
- Stages: `welcome` → `countdown` → `ready` → `opening` → complete.
- Provide a skip/continue action and clear accessible labels.
- Clean timers on unmount; reduced-motion users skip the delay.

### Task 3: Add recipient-facing interactive story components

**Files:**
- Create: `src/components/BirthdayBook.tsx`
- Create: `src/components/StoryChapter.tsx`
- Create: `src/components/ScratchReveal.tsx`
- Create: `src/components/WishCards.tsx`

**Interfaces:**
- Each component is self-contained and keyboard-accessible.
- Book toggles closed/open state and reveals a short message.
- Scratch reveal has a deliberate tap-to-reveal fallback for touch devices and reduced-motion users.
- Story copy remains general; do not fabricate personal memories.
- Wishes can be read in English or Bangla through a shared language state.

### Task 4: Build the birthday-stage composition

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/PinLock.tsx`
- Reuse: `src/components/BirthdayCake.tsx`, `src/components/MemoryGallery.tsx`, `src/components/PersonalLetter.tsx`, `src/components/SimpleMusicPlayer.tsx`, `src/components/FlowerReveal.tsx`

**Behaviors:**
- Order sections like the spec.
- Include language toggle.
- Keep audio controls available without sticky obstruction.
- Trigger a brief fireworks/heart burst on the hero interaction.
- Use existing committed photos/audio only; placeholders remain neutral.

### Task 5: Apply the Violet Film Night design system

**Files:**
- Modify: `src/index.css`
- Modify: `index.html`
- Modify: existing gallery, letter, music, cake, and flower components as required.

**Requirements:**
- Dark plum theatre stage with pearl white/lavender/blush surfaces.
- Velvety curtain folds and a moving spotlight are CSS effects, not heavy video/3D.
- Remove stale galaxy/nebula/space theme metadata and decorative labels.
- Preserve accessible contrast and 44px touch targets.

### Task 6: Run automated and browser verification

**Files:**
- Run: `pnpm test`
- Run: `pnpm build`
- Browser test: public preview at desktop, 375px mobile, and 412px mobile.
- Verify countdown/skip, curtains, decorative PIN, book, scratch, gallery, play/pause, letter, candles, and flower finale.
- Check page/console errors, HTTP asset failures, and horizontal overflow.

### Task 7: Update PR and verify preview

**Files:**
- Update PR #14 title/body with the complete Violet Film Night scope.
- Verify latest Vercel preview matches the final branch SHA.
- Do not merge or change production during this task.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('the app composes the full birthday-film journey in order', async () => {
  const app = await read('../src/App.tsx');
  for (const component of [
    'CinematicOpening', 'PinLock', 'BirthdayBook', 'StoryChapter',
    'MemoryGallery', 'ScratchReveal', 'WishCards', 'BirthdayCake',
    'SimpleMusicPlayer', 'PersonalLetter', 'FlowerReveal'
  ]) assert.ok(app.includes(component), `App.tsx must include ${component}`);
});

test('the experience does not mount the rejected Universe feature set', async () => {
  const app = await read('../src/App.tsx');
  for (const rejected of ['UniverseSections', 'BirthdayStarMap', 'SevenStarQuest', 'StarWishes']) {
    assert.ok(!app.includes(rejected), `App.tsx must not mount ${rejected}`);
  }
});

test('the opening exposes the four recipient-facing cinema stages', async () => {
  const opening = await read('../src/components/CinematicOpening.tsx');
  for (const marker of ['welcome', 'countdown', 'ready', 'opening', 'Open the curtains', 'Skip']) {
    assert.ok(opening.includes(marker), `CinematicOpening must expose ${marker}`);
  }
});

test('the book and scratch reveal have accessible user actions', async () => {
  const [book, scratch] = await Promise.all([
    read('../src/components/BirthdayBook.tsx'),
    read('../src/components/ScratchReveal.tsx')
  ]);
  assert.match(book, /aria-expanded/);
  assert.match(book, /button/);
  assert.match(scratch, /Reveal|Reveal the message|aria-label/);
  assert.match(scratch, /button/);
});

test('global styling includes reduced-motion and mobile layout support', async () => {
  const css = await read('../src/index.css');
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /max-width\s*:\s*(640|680|720)px/);
  assert.match(css, /:focus-visible/);
});

test('PIN input stays synchronous across rapid taps and checks the known birthday code', async () => {
  const pin = await read('../src/components/PinLock.tsx');
  assert.match(pin, /enteredRef/);
  assert.match(pin, /next === CORRECT_PIN/);
  assert.match(pin, /unlockTimerRef/);
  assert.match(pin, /clearTimeout\(resetTimerRef\.current\)/);
});

test('the bilingual story chapter has a labelled, visible heading', async () => {
  const story = await read('../src/components/StoryChapter.tsx');
  assert.match(story, /aria-labelledby="chapter-title"/);
  assert.match(story, /A little story, just for you/);
  assert.match(story, /প্রতিটি সুন্দর গল্পে নতুন আলো আসে/);
  assert.match(story, /initial=\{false\}/);
});

test('recipient-facing sections support both English and Bangla copy', async () => {
  const checks = [
    ['BirthdayBook.tsx', 'জন্মদিনের শুভেচ্ছা'],
    ['MemoryGallery.tsx', 'কিছু প্রিয় মুহূর্ত'],
    ['BirthdayCake.tsx', 'জন্মদিনের একটি ইচ্ছা করো'],
    ['SimpleMusicPlayer.tsx', 'একটু গান শোনা যাক'],
    ['FlowerReveal.tsx', 'তোমার জন্য ফুল']
  ];
  for (const [file, phrase] of checks) {
    const source = await read('../src/components/' + file);
    assert.match(source, /language/);
    assert.ok(source.includes(phrase), file + ' must include Bangla copy');
  }
});

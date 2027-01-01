import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { HADITH, audioSrc, toggleHidden, toggleAllHidden } from "./hadith.ts";

// The Kitab ul Asar numbers printed in the study PDF, in order.
const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const BOOK_NUMBERS = [...range(866, 877), ...range(879, 887), ...range(906, 908), ...range(910, 915)];

test("the 30 ahadith are in book order, each with isnad, text and translation", () => {
  assert.deepEqual(HADITH.map((h) => h.book), BOOK_NUMBERS);
  for (const h of HADITH) {
    assert.ok(h.isnad.startsWith("قَالَ مُحَمَّدٌ"), `isnad of ${h.book}`);
    assert.ok(h.matn.trim().length > 10, `text of ${h.book}`);
    assert.ok(h.urdu.trim().length > 10, `translation of ${h.book}`);
  }
});

test("every hadith has its recording", () => {
  for (let n = 1; n <= HADITH.length; n++) {
    assert.equal(audioSrc(n), `hadith/${String(n).padStart(2, "0")}.mp3`);
    assert.ok(existsSync(new URL(`../../public/${audioSrc(n)}`, import.meta.url)), audioSrc(n));
  }
});

test("one card's translation hides and shows without touching the others", () => {
  const one = toggleHidden(new Set(), 3);
  assert.deepEqual([...one], [3]);
  assert.deepEqual([...toggleHidden(one, 3)], []);
});

test("the top button hides all, or shows all once all are hidden", () => {
  const all = toggleAllHidden(new Set([3]));
  assert.equal(all.size, HADITH.length);
  assert.equal(toggleAllHidden(all).size, 0);
});

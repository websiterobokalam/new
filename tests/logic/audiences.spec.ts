import { test, expect } from "@playwright/test";
import { audiences } from "@/content/audiences";
import { photo } from "@/content/photos";

test("six audience pages: government, CSR, schools, government schools, communities, colleges", () => {
  expect(audiences.map((a) => a.slug)).toEqual(["government", "csr", "schools", "government-schools", "communities", "colleges"]);
  expect(new Set(audiences.map((a) => a.slug)).size).toBe(audiences.length);
});

test("every photo an audience page uses is publishable (children only with consent)", () => {
  for (const a of audiences) {
    expect(photo(a.hero), `${a.slug} hero ${a.hero}`).not.toBeNull();
    for (const id of a.gallery) expect(photo(id), `${a.slug} gallery ${id}`).not.toBeNull();
  }
});

test("audience copy makes no numeric claims outside the Claims Register", () => {
  for (const a of audiences) {
    const text = JSON.stringify({ ...a, steps: a.steps.map((s) => s.body), programmes: a.programmes.map((p) => [p.title, p.body]) });
    // Allowed: class ranges, "18+", "NEP"-free, "2 minutes", "two-day". No counts like "500 schools" or "10,000 students".
    expect(text, a.slug).not.toMatch(/\b\d{2,}[,\d]*\+?\s*(schools|students|learners|colleges|districts|teachers|labs|partners)\b/i);
    expect(text, a.slug).not.toMatch(/\d+\s*%/);
    expect(a.description.length, a.slug).toBeGreaterThan(110);
    expect(a.description.length, a.slug).toBeLessThanOrEqual(170);
    expect(a.seoTitle.length, a.slug).toBeLessThanOrEqual(58);
    expect(a.faqs.length, a.slug).toBeGreaterThanOrEqual(3);
  }
});

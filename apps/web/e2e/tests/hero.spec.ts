import { expect, visit, test } from "../lib/fixtures";
import { open } from "../lib/suite";

/**
 * Beranda hero (knowledge/DESIGN-PUBLIC.md §5). The photo once ran off the right edge of the screen and looked cramped
 * against it (user feedback, T-20261128-3). It now ends where the header's right edge ends, in every width, and the
 * headline says the two things ElProof is for: tidier wedding projects, and clients who trust the Portal Klien.
 */

const WIDTHS = [375, 768, 1024, 1280, 1440, 1900];

test.describe("Beranda: hero", () => {
  test("judul menyebut dua hasil: proyek wedding rapi dan klien percaya lewat portal", async ({ browser }, info) => {
    const { page, close } = await open(browser, info, "anon");
    await visit(page, "/");
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveText("Kelola proyek wedding lebih rapi, dan buat klien makin percaya lewat portal.");
    await expect(page.locator("h1 + p")).toContainText("Portal Klien");
    await close();
  });

  for (const width of WIDTHS) {
    test(`foto hero berhenti di tepi kanan isi dan tak meluap di ${width} px`, async ({ browser }, info) => {
      const { page, close } = await open(browser, info, "anon");
      await page.setViewportSize({ width, height: 900 });
      await visit(page, "/");
      const found = await page.evaluate(() => {
        const frame = document.querySelector("main .photo-frame")!;
        const photo = frame.getBoundingClientRect();
        const h1 = document.querySelector("h1")!;
        const textRight = h1.parentElement!.getBoundingClientRect().right;
        const lineHeight = parseFloat(getComputedStyle(h1).lineHeight);
        const cta = [...document.querySelectorAll("[data-testid=site-header] a")].find((a) => /Coba gratis/.test(a.textContent ?? ""));
        return {
          photoRight: photo.right,
          photoLeft: photo.left,
          textRight,
          cornerRight: getComputedStyle(frame).borderTopRightRadius,
          headerRight: cta?.getBoundingClientRect().right ?? null,
          viewport: document.documentElement.clientWidth,
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          lines: Math.round(h1.getBoundingClientRect().height / lineHeight),
        };
      });
      expect(found.overflow).toBeLessThanOrEqual(0);
      expect(found.lines).toBeLessThanOrEqual(5);
      // Never the screen edge: at least the page gutter is left on the right.
      expect(found.viewport - found.photoRight).toBeGreaterThanOrEqual(15);
      // Rounded on every corner, including the right one that used to be square against the screen edge.
      expect(found.cornerRight).not.toBe("0px");
      // Side by side from 1024 px: the photo never runs under the text column.
      if (width >= 1024) expect(found.photoLeft).toBeGreaterThanOrEqual(found.textRight);
      // From 1024 px the photo lines up with the header's right edge (the "Coba gratis" button on desktop).
      if (width >= 1024) expect(Math.abs(found.photoRight - (found.headerRight ?? -1))).toBeLessThanOrEqual(1);
      await close();
    });
  }
});

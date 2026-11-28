import type { Page } from "@playwright/test";
import { expect, visit, test } from "../lib/fixtures";
import { open } from "../lib/suite";

// ADR-0052: the Beranda's only claim about users is "N+ wedding organizer". The API floors the number to a multiple of 10 and
// answers null under 20; the page prints what it gets and shows nothing when it gets null, an error, or (a rogue
// answer) a value under 20. These tests mock the endpoint to pin the boundary on both sides: 19, 20, 21.

const STATS_URL = /\/api\/v1\/public\/stats$/;

async function answer(page: Page, count: number | null) {
  await page.route(STATS_URL, (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ success: true, message: "ok", data: { weddingOrganizerCount: count } }),
    }),
  );
}

test.describe("Beranda: bukti jumlah wedding organizer", () => {
  for (const count of [null, 0, 19]) {
    test(`tidak tampil bila API menjawab ${count === null ? "null" : count}`, async ({ browser }, info) => {
      const { page, close } = await open(browser, info, "anon");
      await answer(page, count);
      await visit(page, "/");
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByRole("region", { name: "Pengguna ElProof" })).toHaveCount(0);
      await expect(page.getByText("wedding organizer terdaftar di ElProof")).toHaveCount(0);
      await close();
    });
  }

  for (const count of [20, 21, 30, 140]) {
    test(`tampil "${count}+" bila API menjawab ${count} (angka dicetak apa adanya)`, async ({ browser }, info) => {
      const { page, close } = await open(browser, info, "anon");
      await answer(page, count);
      await visit(page, "/");
      const band = page.getByRole("region", { name: "Pengguna ElProof" });
      await expect(band).toBeVisible();
      await expect(band.getByText(`${count}+`, { exact: true })).toBeVisible();
      await expect(band.getByText("wedding organizer terdaftar di ElProof")).toBeVisible();
      await close();
    });
  }

  test("tidak tampil, dan halaman tetap utuh, bila API gagal", async ({ browser }, info) => {
    const { page, close } = await open(browser, info, "anon");
    await page.route(STATS_URL, (route) => route.fulfill({ status: 500, contentType: "application/json", body: JSON.stringify({ success: false, message: "x", errors: null }) }));
    await visit(page, "/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("region", { name: "Pengguna ElProof" })).toHaveCount(0);
    await close();
  });

  test("jawaban yang bentuknya salah diperlakukan sebagai tidak ada angka", async ({ browser }, info) => {
    const { page, close } = await open(browser, info, "anon");
    await page.route(STATS_URL, (route) => route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, message: "ok", data: { weddingOrganizerCount: "banyak" } }) }));
    await visit(page, "/");
    await expect(page.getByRole("region", { name: "Pengguna ElProof" })).toHaveCount(0);
    await close();
  });

  test("angka yang datang terlambat tidak menggeser bagian Harga yang sedang dituju", async ({ browser }, info) => {
    const { page, close } = await open(browser, info, "anon");
    await page.route(STATS_URL, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: true, message: "ok", data: { weddingOrganizerCount: 30 } }),
      });
    });
    await page.goto("/#harga");
    // Chromium keeps the scroll position by itself when content is inserted above the viewport (scroll anchoring);
    // switch that off so the test exercises our own correction (Safari has no such feature).
    await page.addStyleTag({ content: "html,body{overflow-anchor:none}" });
    await expect(page.getByRole("region", { name: "Pengguna ElProof" })).toBeVisible({ timeout: 10_000 });
    // The band is above the price section now; the page must have put the price section back at the top.
    await expect
      .poll(() => page.evaluate(() => document.getElementById("harga")?.getBoundingClientRect().top ?? 9999))
      .toBeLessThan(150);
    await close();
  });

  test("tanpa luapan ke samping di 375 px saat bagian bukti tampil", async ({ browser }, info) => {
    const { page, close } = await open(browser, info, "anon");
    await page.setViewportSize({ width: 375, height: 812 });
    await answer(page, 30);
    await visit(page, "/");
    await expect(page.getByRole("region", { name: "Pengguna ElProof" })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await close();
  });
});

import type { Page } from "@playwright/test";
import { expect, visit, test } from "../lib/fixtures";
import { open } from "../lib/suite";

/**
 * Layering of the public site (knowledge/DESIGN-PUBLIC.md › Lapisan). The sticky header (and, on phones, the action
 * bar) must be above the page content at every scroll position and width. The Hero slip once drew over the header at
 * scrollY ≈ 500 because both used z-index 10 and the later element in the DOM won; no test looked at a scrolled page.
 *
 * The check is what a person sees: `document.elementFromPoint` at points inside the header's box after scrolling in
 * steps from the top to the bottom. Whatever answers there must be inside the header.
 */

const WIDTHS = [360, 375, 768, 1024, 1280, 1440, 1900, 2560];
const PAGES = [
  { path: "/", name: "Beranda" },
  { path: "/tentang-kami", name: "Tentang kami" },
  { path: "/faq", name: "FAQ" },
  { path: "/kontak", name: "Kontak" },
  { path: "/syarat-ketentuan", name: "Syarat dan ketentuan (halaman hukum)" },
];
const AUTH_PAGES = [
  { path: "/login", name: "Masuk" },
  { path: "/daftar", name: "Daftar" },
];
const STEP = 120;
const PHONE = 640; // the `sm` breakpoint: below it the action bar exists
const SITE_HEADER = "[data-testid=site-header]";
const ACTION_BAR = "[data-testid=phone-action-bar]";

/* ---- Browser side. Plain top-level functions: each is serialised into the page, so they use no closure. ---- */

function raf(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
}

function label(el: Element | null): string {
  if (!el) return "nothing";
  const classes = String(el.className).split(/\s+/).slice(0, 3).join(".");
  return `${el.tagName.toLowerCase()}.${classes} «${(el.textContent ?? "").trim().slice(0, 30)}»`;
}

function visible(x: number, y: number): boolean {
  return x >= 0 && y >= 0 && x < window.innerWidth && y < window.innerHeight;
}

/** A grid across the box plus the centre of every link and button inside it. */
function pointsIn(box: HTMLElement): Array<[number, number]> {
  const r = box.getBoundingClientRect();
  const points: Array<[number, number]> = [];
  // Every ~40 px across (a slip is never narrower), on three rows that reach 2 px from the top and bottom edges.
  for (let x = r.left + 2; x < r.right - 1; x += 40) {
    for (const y of [r.top + 2, r.top + r.height / 2, r.bottom - 3]) points.push([x, y]);
  }
  for (const el of box.querySelectorAll<HTMLElement>("a, button")) {
    const b = el.getBoundingClientRect();
    if (b.width > 0 && b.height > 0) points.push([b.left + b.width / 2, b.top + b.height / 2]);
  }
  return points;
}

/** Points inside `box` that something outside it answers for, at the current scroll position. */
function coveredNow(box: HTMLElement, y: number): string[] {
  const r = box.getBoundingClientRect();
  if (box.hidden || r.width === 0 || r.height === 0) return [];
  const failures: string[] = [];
  for (const [x, py] of pointsIn(box)) {
    if (!visible(x, py)) continue;
    const hit = document.elementFromPoint(x, py);
    if (!hit || !box.contains(hit)) failures.push(`scrollY ${y}: (${Math.round(x)},${Math.round(py)}) answered by ${label(hit)}`);
  }
  return failures;
}

function maxScroll(): number {
  return document.documentElement.scrollHeight - window.innerHeight;
}

async function goTo(y: number): Promise<void> {
  window.scrollTo({ top: y, behavior: "instant" });
  await raf();
}

/** Scrolls once through the whole page so lazy sections mount and the height is final. */
async function warmUp(): Promise<void> {
  for (let y = 0; y <= maxScroll(); y += 600) await goTo(y);
  await new Promise((resolve) => setTimeout(resolve, 400));
}

async function sweepBox(selector: string, step: number): Promise<string[]> {
  await warmUp();
  const failures: string[] = [];
  const stops = [maxScroll()];
  for (let y = 0; y < maxScroll(); y += step) stops.push(y);
  for (const y of stops) {
    await goTo(y);
    const box = document.querySelector<HTMLElement>(selector);
    if (box) failures.push(...coveredNow(box, y));
  }
  return failures;
}

/** Around the current position, in steps, the way a person nudges the page after a jump. */
async function sweepAround(selector: string, reach: number, step: number): Promise<string[]> {
  const failures: string[] = [];
  const start = window.scrollY;
  for (let dy = -reach; dy <= reach; dy += step) {
    await goTo(Math.max(0, start + dy));
    const box = document.querySelector<HTMLElement>(selector);
    if (box) failures.push(...coveredNow(box, window.scrollY));
  }
  return failures;
}

/** Every control of the page answers for itself (the slip over a photo never covers a form). */
function controlsCovered(y: number): string[] {
  const failures: string[] = [];
  for (const el of document.querySelectorAll<HTMLElement>("main a, main button, main input")) {
    const b = el.getBoundingClientRect();
    const x = b.left + b.width / 2;
    const py = b.top + b.height / 2;
    if (b.width === 0 || !visible(x, py)) continue;
    const hit = document.elementFromPoint(x, py);
    if (!hit || !(el.contains(hit) || hit.contains(el))) failures.push(`scrollY ${y}: ${label(el)} answered by ${label(hit)}`);
  }
  return failures;
}

async function sweepControls(step: number): Promise<string[]> {
  const failures: string[] = [];
  for (let y = 0; y <= maxScroll(); y += step) {
    await goTo(y);
    failures.push(...controlsCovered(y));
  }
  return failures;
}

/** Where the last visible link of the open phone menu is, and whether it answers at its centre. */
function menuLastLink(): { bottom: number; height: number; hits: boolean; text: string; scrolls: boolean; headerBottom: number } {
  const menu = document.querySelector<HTMLElement>("[data-testid=site-header] nav[aria-label=Menu]");
  const links = [...(menu?.querySelectorAll<HTMLElement>("a") ?? [])].filter((a) => a.getClientRects().length > 0);
  const a = links[links.length - 1];
  const b = a.getBoundingClientRect();
  const header = document.querySelector<HTMLElement>("[data-testid=site-header]");
  const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
  return { bottom: Math.round(b.bottom), height: window.innerHeight, hits: !!hit && a.contains(hit),
    text: (a.textContent ?? "").trim(),
    scrolls: !!menu && menu.scrollHeight > menu.clientHeight,
    headerBottom: Math.round(header?.getBoundingClientRect().bottom ?? 0),
  };
}

/** Each link of the open phone menu, and its lower edge, must answer for the menu. */
function menuCovered(): string[] {
  const menu = document.querySelector<HTMLElement>("[data-testid=site-header] nav[aria-label=Menu]");
  if (!menu) return ["phone menu not found"];
  const failures: string[] = [];
  for (const el of menu.querySelectorAll<HTMLElement>("a")) {
    const b = el.getBoundingClientRect();
    const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
    if (!hit || !el.contains(hit)) failures.push(`${label(el)} answered by ${label(hit)}`);
  }
  const r = menu.getBoundingClientRect();
  const edge = document.elementFromPoint(r.left + r.width / 2, r.bottom - 4);
  if (!edge || !menu.contains(edge)) failures.push(`menu lower edge answered by ${label(edge)}`);
  return failures;
}

const PROBE = [raf, label, visible, pointsIn, coveredNow, maxScroll, goTo, warmUp, sweepBox, sweepAround, controlsCovered, sweepControls, menuLastLink, menuCovered]
  .map((fn) => fn.toString())
  .join("\n");

/* ---- Node side ---- */

type MenuProbe = { bottom: number; height: number; hits: boolean; text: string; scrolls: boolean; headerBottom: number };
type Browser = Parameters<typeof open>[0];
type Info = Parameters<typeof open>[1];

async function load(browser: Browser, info: Info, path: string, width: number, height = 1000) {
  const { page, close } = await open(browser, info, "anon");
  await page.setViewportSize({ width, height });
  await visit(page, path);
  await page.addScriptTag({ content: PROBE });
  return { page, close };
}

function run<T>(page: Page, expression: string): Promise<T> {
  return page.evaluate(expression) as Promise<T>;
}

function expectClear(covered: string[]): void {
  expect(covered, covered.slice(0, 6).join("\n")).toEqual([]);
}

async function checkHeaderWhileScrolling(browser: Browser, info: Info, path: string, width: number): Promise<void> {
  const { page, close } = await load(browser, info, path, width);
  await expect(page.locator(SITE_HEADER)).toBeVisible();
  expectClear(await run<string[]>(page, `sweepBox('${SITE_HEADER}', ${STEP})`));
  // On a phone the action bar appears after the first screen; it too sits above the content.
  if (width < PHONE) {
    expectClear(await run<string[]>(page, `sweepBox('${ACTION_BAR}', ${STEP})`));
    // Beranda is long enough to reach it; the others may be too short, so only here is a missing bar a failure.
    if (path === "/") await expect(page.locator(ACTION_BAR), "the bar shows after the first screen").toBeVisible();
  }
  await close();
}

async function checkHashJumps(browser: Browser, info: Info, width: number): Promise<void> {
  const { page, close } = await load(browser, info, "/", width);
  for (const hash of ["#cara-kerja", "#harga"]) {
    await visit(page, `/${hash}`);
    await page.addScriptTag({ content: PROBE });
    await expect.poll(() => page.evaluate(() => window.scrollY), { message: `scrolled to ${hash}` }).toBeGreaterThan(300);
    await page.waitForTimeout(700); // the layout holds the landing spot for a moment; let it settle
    expectClear(await run<string[]>(page, `sweepAround('${SITE_HEADER}', 240, ${STEP})`));
  }
  await close();
}

async function checkPhoneMenu(browser: Browser, info: Info, height: number, scrollY: number): Promise<void> {
  const { page, close } = await load(browser, info, "/", 360, height);
  await page.evaluate(`goTo(${scrollY})`);
  await page.getByRole("button", { name: "Buka menu" }).click();
  await expect(page.getByRole("navigation", { name: "Menu" })).toBeVisible();
  expectClear(await run<string[]>(page, "menuCovered()"));
  await close();
}

async function openMenu(page: Page) {
  await page.getByRole("button", { name: "Buka menu" }).click();
  const menu = page.getByRole("navigation", { name: "Menu" });
  await expect(menu).toBeVisible();
  return menu;
}

/** On a short screen the menu is capped to the space under the header and scrolls by itself: its last link can be reached. */
async function checkMenuReachable(browser: Browser, info: Info, width: number, height: number, mustScroll: boolean): Promise<void> {
  const { page, close } = await load(browser, info, "/", width, height);
  await page.evaluate("goTo(900)");
  const menu = await openMenu(page);
  const last = menu.getByRole("link").last();
  await last.scrollIntoViewIfNeeded();
  const w = await run<MenuProbe>(page, "menuLastLink()");
  // A guard case fits without help; a "scrolls" case is taller than the space, so only the height cap and its own scroll make it pass.
  expect(w.scrolls, `the menu panel ${mustScroll ? "needs" : "does not need"} its own scroll at ${width}x${height}`).toBe(mustScroll);
  expect(w.headerBottom, "the open header ends inside the screen").toBeLessThanOrEqual(w.height);
  expect(w.bottom, `last menu link «${w.text}» ends inside the ${w.height} px screen`).toBeLessThanOrEqual(w.height);
  expect(w.hits, `last menu link «${w.text}» answers at its centre`).toBe(true);
  await expect(page.locator(SITE_HEADER)).toBeInViewport();
  await close();
}

async function checkMenuEscape(browser: Browser, info: Info): Promise<void> {
  const { page, close } = await load(browser, info, "/", 375, 812);
  await page.evaluate("goTo(900)");
  const menu = await openMenu(page);
  await menu.getByRole("link").first().focus(); // keyboard users are inside the menu when they press Escape
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  const toggle = page.getByRole("button", { name: "Buka menu" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle, "focus returns to the menu button").toBeFocused();
  await close();
}

async function checkSingleMasuk(browser: Browser, info: Info): Promise<void> {
  const { page, close } = await load(browser, info, "/", 768, 1024);
  await openMenu(page);
  await expect(page.locator(SITE_HEADER).getByRole("link", { name: /^Masuk/ }), "one Masuk link in the header between sm and lg").toHaveCount(1);
  await close();
}

async function checkFormNotCovered(browser: Browser, info: Info, path: string, width: number): Promise<void> {
  const { page, close } = await load(browser, info, path, width);
  expectClear(await run<string[]>(page, `sweepControls(${STEP})`));
  await close();
}

test.describe("public site layering (header and phone action bar above the content)", () => {
  for (const width of WIDTHS) {
    for (const p of PAGES) {
      test(`${p.name} at ${width} px: nothing from the page draws over the header while scrolling`, ({ browser }, info) =>
        checkHeaderWhileScrolling(browser, info, p.path, width));
    }
  }

  for (const width of [360, 1280, 1900]) {
    test(`Beranda at ${width} px: jumping to #cara-kerja and #harga keeps the header on top`, ({ browser }, info) =>
      checkHashJumps(browser, info, width));
  }

  test("the open phone menu is above the page content, also on a scrolled Beranda", ({ browser }, info) =>
    checkPhoneMenu(browser, info, 800, 500));

  // Past the action bar's threshold (560) on a short screen the menu reaches down to where the bar sits: the menu wins.
  test("the open phone menu is above the action bar on a short phone screen", ({ browser }, info) =>
    checkPhoneMenu(browser, info, 480, 900));

  // The first three fit as they are (guards); the last two are shorter than the open header, so the capped panel must scroll.
  for (const [width, height, mustScroll] of [
    [667, 375, false],
    [375, 600, false],
    [360, 480, false],
    [667, 320, true],
    [360, 400, true],
  ] as const) {
    test(`the open phone menu on a ${width}x${height} screen: its last link can be reached${mustScroll ? " by scrolling the panel" : ""}`, ({ browser }, info) =>
      checkMenuReachable(browser, info, width, height, mustScroll));
  }

  test("Escape closes the phone menu and returns focus to the menu button", ({ browser }, info) => checkMenuEscape(browser, info));

  test("at 768 px the open menu does not repeat the Masuk link the header already shows", ({ browser }, info) =>
    checkSingleMasuk(browser, info));

  // Masuk and Daftar have no header; their risk is the photo slip (overhanging) covering the form.
  for (const width of WIDTHS) {
    for (const p of AUTH_PAGES) {
      test(`${p.name} at ${width} px: the slip over the photo never covers the form`, ({ browser }, info) =>
        checkFormNotCovered(browser, info, p.path, width));
    }
  }
});

import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const zones = JSON.parse(
  readFileSync(new URL("../src/data/prom.json", import.meta.url), "utf8")
).features.map((f) => f.properties);
const faq = JSON.parse(
  readFileSync(new URL("../src/data/faq.json", import.meta.url), "utf8")
);

// The map object is not reachable from the page, so a zone is clicked by working
// out where it is on screen. These two values must match AppMap.vue.
const START = { center: [30.49354, 50.44423], zoom: 11 };
const ZONE = zones.find((z) => z.id === 87); // вул. Жилянська, next to the start centre

function screenPoint(page, lon, lat) {
  const world = 512 * 2 ** START.zoom;
  const x = (l) => ((l + 180) / 360) * world;
  const y = (l) =>
    ((1 - Math.asinh(Math.tan((l * Math.PI) / 180)) / Math.PI) / 2) * world;
  const { width, height } = page.viewportSize();
  return [
    width / 2 + x(lon) - x(START.center[0]),
    height / 2 + y(lat) - y(START.center[1]),
  ];
}

// same grouping the card uses: 75397 -> "75 397"
const grouped = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

function watch(page) {
  const problems = [];
  const external = [];
  page.on("pageerror", (e) => problems.push(`script error: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") problems.push(`console error: ${m.text()}`);
  });
  page.on("response", (r) => {
    if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`);
  });
  page.on("request", (r) => {
    const u = r.url();
    if (!/^(http:\/\/localhost|blob:|data:)/.test(u)) external.push(u);
  });
  return { problems, external };
}

async function openMap(page) {
  await page.goto("/");
  await expect(page.locator(".loader")).toHaveCount(0);
  await page.waitForTimeout(1000); // let the first frame of zones render
}

async function selectZone(page) {
  const [x, y] = screenPoint(page, ZONE.lon, ZONE.lat);
  await page.mouse.click(x, y);
  await expect(page.getByRole("heading", { name: ZONE.street })).toBeVisible();
}

test("map loads cleanly from local files only", async ({ page }) => {
  const seen = watch(page);
  await openMap(page);
  await expect(page.locator("canvas")).toHaveCount(1);
  await expect(page.locator(".maplibregl-ctrl-attrib")).toContainText(
    "OpenStreetMap"
  );
  expect(seen.problems, seen.problems.join("\n")).toEqual([]);
  expect(seen.external, "requests to other hosts").toEqual([]);
});

test("zone card shows each value under its own label", async ({ page }) => {
  await openMap(page);
  await selectZone(page);
  const field = (label) =>
    page.locator("span", { hasText: label }).locator("xpath=following-sibling::*[1]");
  await expect(field("Клас:")).toHaveText(ZONE.class);
  await expect(field("Квартир:")).toHaveText(grouped(ZONE.apartments));
  await expect(field("Початкова ціна, ₴/м²:")).toHaveText(grouped(ZONE.cost));
  await expect(field("Потенціал, млн ₴:")).toHaveText(
    grouped(ZONE.money_amount_text)
  );
});

test("competitors can be switched on for a selected zone", async ({ page }) => {
  const seen = watch(page);
  await openMap(page);
  await selectZone(page);
  await page.getByText("Показати конкурентів").click();
  await expect(page.locator("#AcceptConditions")).toBeChecked();
  await page.waitForTimeout(1500); // competitor labels load their glyphs
  expect(seen.problems, seen.problems.join("\n")).toEqual([]);
});

test("FAQ opens with every question and closes", async ({ page }) => {
  await openMap(page);
  await page.locator("button:has(svg)").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  for (const item of faq) await expect(dialog.getByText(item.title)).toBeVisible();
  await dialog.getByRole("button", { name: "Закрити" }).click();
  await expect(dialog).toHaveCount(0);
});

test("a message is shown when the basemap file cannot be read", async ({ page }) => {
  await page.route("**/basemap.pmtiles", (route) => route.abort());
  await page.goto("/");
  await expect(page.getByRole("alert")).toContainText(
    "Не вдалося завантажити карту"
  );
  await expect(page.getByRole("button", { name: "Оновити сторінку" })).toBeVisible();
});

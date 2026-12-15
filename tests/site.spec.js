// @ts-check
const { test, expect } = require("@playwright/test");

const PAGES = [
  { path: "/", name: "Home" },
  { path: "/loremar-1.html", name: "Loremar 1" },
  { path: "/loremar-2.html", name: "Loremar 2" },
  { path: "/loremar-3.html", name: "Loremar 3" },
  { path: "/guia-loremar.html", name: "Printable Guide" },
];

const APARTMENT_PAGES = [
  { path: "/loremar-1.html", aptNum: "1" },
  { path: "/loremar-2.html", aptNum: "2" },
  { path: "/loremar-3.html", aptNum: "3" },
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

/**
 * Strip whitespace, NBSP, narrow NBSP, and thousands separators so locale-formatted
 * amounts like "1.305 €", "1 305 €", "1,305 €", and "1305 €" compare reliably.
 */
function normalizeDigits(text) {
  return String(text || "").replace(/[\s\u00A0\u202F.,]/g, "");
}

/**
 * Flatten JSON-LD scripts (supporting single objects, arrays, and @graph arrays).
 */
function flattenJsonLd(parsedBlocks) {
  const nodes = [];
  const visit = (item) => {
    if (!item || typeof item !== "object") return;
    if (Array.isArray(item)) {
      item.forEach(visit);
      return;
    }
    nodes.push(item);
    if (Array.isArray(item["@graph"])) {
      item["@graph"].forEach(visit);
    }
  };
  parsedBlocks.forEach(visit);
  return nodes;
}

function hasSchemaType(node, expectedType) {
  const t = node && node["@type"];
  if (Array.isArray(t)) return t.includes(expectedType);
  return t === expectedType;
}

/**
 * Attach strict error listeners for page errors, console errors, and same-origin
 * network failures. External third-party network failures (e.g. blocked OSM tiles
 * or Google Fonts in offline CI sandboxes) do not cause false positives.
 */
function attachErrorListeners(page, baseOrigin) {
  const pageErrors = [];
  const consoleErrors = [];
  const sameOriginFailures = [];

  page.on("pageerror", (err) => {
    pageErrors.push(err.message || String(err));
  });

  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    const locUrl = msg.location()?.url || "";
    const isExternalResourceError =
      /Failed to load resource/i.test(text) &&
      locUrl !== "" &&
      !locUrl.startsWith(baseOrigin);
    if (!isExternalResourceError) {
      consoleErrors.push(locUrl ? `${text} (${locUrl})` : text);
    }
  });

  page.on("requestfailed", (req) => {
    const url = req.url();
    const errText = req.failure()?.errorText || "requestfailed";
    if (url.startsWith(baseOrigin) && errText !== "net::ERR_ABORTED") {
      sameOriginFailures.push(`${errText}: ${url}`);
    }
  });

  page.on("response", (res) => {
    const url = res.url();
    if (url.startsWith(baseOrigin) && res.status() >= 400) {
      sameOriginFailures.push(`HTTP ${res.status()}: ${url}`);
    }
  });

  return { pageErrors, consoleErrors, sameOriginFailures };
}

/**
 * Force all non-Leaflet lazy images to load eagerly, scroll through the page
 * to trigger reveal observers, and verify every image loaded with naturalWidth > 0.
 */
async function triggerLazyImagesAndAudit(page) {
  await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll("img"));
    for (const img of imgs) {
      if (img.classList.contains("leaflet-tile")) continue;
      if (img.loading === "lazy") {
        img.loading = "eager";
      }
      // If still incomplete after switching to eager, nudge decoding
      if (!img.complete && img.getAttribute("src")) {
        const s = img.getAttribute("src");
        img.setAttribute("src", s);
      }
    }
  });

  await page.waitForFunction(
    () => {
      const imgs = Array.from(document.querySelectorAll("img"));
      return imgs.every((img) => {
        if (img.classList.contains("leaflet-tile")) return true;
        if (!img.getAttribute("src")) return true;
        return img.complete;
      });
    },
    null,
    { timeout: 10_000 }
  );

  return page.evaluate(() => {
    const broken = [];
    const imgs = Array.from(document.querySelectorAll("img"));
    for (const img of imgs) {
      if (img.classList.contains("leaflet-tile")) continue;
      const srcAttr = img.getAttribute("src");
      if (!srcAttr) continue;
      if (!img.complete || img.naturalWidth === 0) {
        broken.push({
          src: srcAttr,
          complete: img.complete,
          naturalWidth: img.naturalWidth,
        });
      }
    }
    return broken;
  });
}

/* ==========================================================================
   1. Page Health & Zero-Overflow (Desktop & Mobile)
   ========================================================================== */
test.describe("Page health & zero-overflow", () => {
  for (const vp of VIEWPORTS) {
    for (const entry of PAGES) {
      test(`${entry.name} (${entry.path}) on ${vp.name} (${vp.width}x${vp.height})`, async ({
        page,
        baseURL,
      }) => {
        const baseOrigin = new URL(baseURL || "http://127.0.0.1:8787").origin;
        const { pageErrors, consoleErrors, sameOriginFailures } =
          attachErrorListeners(page, baseOrigin);

        await page.setViewportSize({ width: vp.width, height: vp.height });
        const response = await page.goto(entry.path, { waitUntil: "domcontentloaded" });
        expect(response, `Expected response for ${entry.path}`).not.toBeNull();
        expect(response.status()).toBe(200);

        await page.waitForLoadState("load");

        const brokenImages = await triggerLazyImagesAndAudit(page);
        expect(brokenImages, `Broken images on ${entry.path} (${vp.name})`).toEqual([]);

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(
          overflow.scrollWidth,
          `Horizontal overflow on ${entry.path} (${vp.name}): scrollWidth=${overflow.scrollWidth}, innerWidth=${overflow.innerWidth}`
        ).toBeLessThanOrEqual(overflow.innerWidth);

        expect(pageErrors, `Uncaught page errors on ${entry.path}`).toEqual([]);
        expect(consoleErrors, `Console errors on ${entry.path}`).toEqual([]);
        expect(sameOriginFailures, `Failed same-origin requests on ${entry.path}`).toEqual([]);
      });
    }
  }
});

/* ==========================================================================
   2. SEO, Metadata & Structured Data
   ========================================================================== */
test.describe("SEO & structured data", () => {
  for (const entry of PAGES) {
    test(`${entry.name} (${entry.path}) has single <h1> and no claude:search meta`, async ({
      page,
    }) => {
      const response = await page.goto(entry.path, { waitUntil: "domcontentloaded" });
      expect(response && response.status()).toBe(200);

      const h1s = page.locator("h1");
      await expect(h1s).toHaveCount(1);
      const h1Text = ((await h1s.first().textContent()) || "").trim();
      expect(h1Text.length).toBeGreaterThan(0);

      await expect(page.locator('meta[name="claude:search"]')).toHaveCount(0);
    });
  }

  test("Home (/) has valid JSON-LD @graph with LodgingBusiness/VacationRental and FAQPage", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const rawScripts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(rawScripts.length).toBeGreaterThanOrEqual(1);

    const parsed = rawScripts.map((s) => JSON.parse(s));
    const hasGraph = parsed.some((obj) => Array.isArray(obj && obj["@graph"]));
    expect(hasGraph, "Home JSON-LD should contain an @graph array").toBe(true);

    const nodes = flattenJsonLd(parsed);
    const hasLodging = nodes.some(
      (n) => hasSchemaType(n, "LodgingBusiness") || hasSchemaType(n, "VacationRental")
    );
    const faqNode = nodes.find((n) => hasSchemaType(n, "FAQPage"));

    expect(hasLodging, "Home JSON-LD @graph should contain LodgingBusiness/VacationRental").toBe(
      true
    );
    expect(faqNode, "Home JSON-LD @graph should contain FAQPage").toBeDefined();
    expect(Array.isArray(faqNode.mainEntity) && faqNode.mainEntity.length).toBeGreaterThan(0);
  });

  for (const apt of APARTMENT_PAGES) {
    test(`${apt.path} has valid VacationRental JSON-LD`, async ({ page }) => {
      await page.goto(apt.path, { waitUntil: "domcontentloaded" });

      const rawScripts = await page
        .locator('script[type="application/ld+json"]')
        .allTextContents();
      expect(rawScripts.length).toBeGreaterThanOrEqual(1);

      const parsed = rawScripts.map((s) => JSON.parse(s));
      const nodes = flattenJsonLd(parsed);
      const hasVacationRental = nodes.some((n) => hasSchemaType(n, "VacationRental"));
      expect(
        hasVacationRental,
        `${apt.path} JSON-LD should include a VacationRental entity`
      ).toBe(true);
    });
  }

  test("sitemap.xml is valid and lists all v2 pages", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.status()).toBe(200);
    const xml = await res.text();

    expect(xml).toContain("<urlset");
    expect(xml).toContain("</urlset>");
    expect(xml).toContain("loremar-1.html");
    expect(xml).toContain("loremar-2.html");
    expect(xml).toContain("loremar-3.html");
    expect(xml).toContain("guia-loremar.html");
  });

  test("robots.txt returns HTTP 200 and declares sitemap", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(res.status()).toBe(200);
    const body = await res.text();

    expect(body).toMatch(/User-agent:/i);
    expect(body).toMatch(/Sitemap:.*sitemap\.xml/i);
  });
});

/* ==========================================================================
   3. Trilingual Switching (ES / EN / DE)
   ========================================================================== */
test.describe("Trilingual switching (ES / EN / DE)", () => {
  for (const targetPath of ["/", "/loremar-1.html"]) {
    test(`Switches ES / DE / EN cleanly on ${targetPath}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(targetPath, { waitUntil: "domcontentloaded" });

      const snapshots = {};
      for (const lang of ["es", "de", "en"]) {
        const langBtn = page.locator(`.site-header .lang-switch button[data-lang="${lang}"]`);
        await expect(langBtn).toBeVisible();
        await langBtn.click();

        await expect(langBtn).toHaveAttribute("aria-pressed", "true");
        await expect(page.locator("html")).toHaveAttribute("lang", lang);

        const title = await page.title();
        const metaDesc = await page
          .locator('meta[name="description"]')
          .getAttribute("content");
        const h1Text = ((await page.locator("h1").first().textContent()) || "").trim();
        const mainText = ((await page.locator("main").textContent()) || "").trim();

        expect(title.trim().length).toBeGreaterThan(0);
        expect((metaDesc || "").trim().length).toBeGreaterThan(0);
        expect(h1Text.length).toBeGreaterThan(0);

        snapshots[lang] = { title, metaDesc, h1Text, mainText };
      }

      expect(new Set(["es", "de", "en"].map((l) => snapshots[l].title)).size).toBe(3);
      expect(new Set(["es", "de", "en"].map((l) => snapshots[l].metaDesc)).size).toBe(3);
      expect(new Set(["es", "de", "en"].map((l) => snapshots[l].mainText)).size).toBe(3);

      if (targetPath === "/") {
        expect(new Set(["es", "de", "en"].map((l) => snapshots[l].h1Text)).size).toBe(3);
      } else {
        // Apartment page <h1> must stay visible and valid in every language
        await expect(page.locator("h1").first()).toBeVisible();
      }
    });
  }
});

/* ==========================================================================
   4. Lightbox Gallery
   ========================================================================== */
test.describe("Lightbox gallery", () => {
  async function verifyLightboxFlow(page, triggerLocator) {
    await triggerLocator.scrollIntoViewIfNeeded();
    await triggerLocator.click();

    const lightbox = page.locator("#lightbox");
    await expect(lightbox).toHaveClass(/is-open/);
    await expect(lightbox).toHaveAttribute("aria-hidden", "false");

    const img = page.locator("#lightbox-img");
    const counter = page.locator("#lightbox-counter");
    const initialSrc = await img.getAttribute("src");
    const initialCounter = (await counter.textContent()) || "";

    await page.locator("#lightbox-next").click();

    await expect(img).not.toHaveAttribute("src", initialSrc || "");
    await expect(counter).not.toHaveText(initialCounter);

    await page.keyboard.press("Escape");

    await expect(lightbox).not.toHaveClass(/is-open/);
    await expect(lightbox).toHaveAttribute("aria-hidden", "true");
  }

  test("Opens from apartment 1 on /, advances to next photo, and closes with Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const trigger = page.locator('#apt1 [data-open-lightbox="1"]').first();
    await verifyLightboxFlow(page, trigger);
  });

  test("Opens on /loremar-1.html, advances to next photo, and closes with Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/loremar-1.html", { waitUntil: "domcontentloaded" });

    const trigger = page.locator('[data-open-lightbox="1"], [data-open-lightbox]').first();
    await verifyLightboxFlow(page, trigger);
  });
});

/* ==========================================================================
   5. Stay & Ecotasa Estimator Math
   ========================================================================== */
test.describe("Stay & Ecotasa estimator", () => {
  test("Calculates multi-season stay (2027-06-28 to 2027-07-08, 3 adults + 1 child) & WhatsApp link on /?lang=es", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/?lang=es", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("lang", "es");

    const askSection = page.locator("#ask");
    await askSection.scrollIntoViewIfNeeded();

    // Fill arrival first (arrival change auto-defaults departure to +7d), then departure
    await page.locator("#est-in").fill("2027-06-28");
    await page.locator("#est-out").fill("2027-07-08");
    await expect(page.locator("#est-in")).toHaveValue("2027-06-28");
    await expect(page.locator("#est-out")).toHaveValue("2027-07-08");

    // Increment adults from 2 -> 3 and children from 0 -> 1
    await page.locator("#step-adults-plus").click();
    await page.locator("#step-children-plus").click();
    await expect(page.locator("#est-adults-val")).toHaveText("3");
    await expect(page.locator("#est-children-val")).toHaveText("1");

    // 3 nights Jun (110/115) + 7 nights Jul (125/130) + 1 extra adult * 10 * 10 = 1305 / 1355
    const totalEl = page.locator(".price-breakdown__total");
    await expect(totalEl).not.toHaveText("—");
    const normalizedTotal = normalizeDigits(await totalEl.textContent());
    expect(normalizedTotal).toContain("1305");
    expect(normalizedTotal).toContain("1355");

    // Ecotasa: 3 adults * (8 * 2 + 2 * 1) = 54 EUR
    const rows = page.locator("#pb-rows");
    await expect(rows).toBeVisible();
    const ecotasaRow = rows.locator("li").filter({ hasText: /ecotasa|tasa|tax|kurtaxe/i });
    await expect(ecotasaRow).toHaveCount(1);
    expect(normalizeDigits(await ecotasaRow.textContent())).toContain("54");

    // WhatsApp link includes phone number and encoded message
    const waHref = (await page.locator("#btn-wa").getAttribute("href")) || "";
    expect(waHref).toContain("wa.me/34601983970");
    expect(waHref).toContain("text=");
  });

  test("Pre-selects Loremar 3 and calculates exact unit total on /loremar-3.html", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/loremar-3.html?lang=es", { waitUntil: "domcontentloaded" });

    const askSection = page.locator("#ask");
    await askSection.scrollIntoViewIfNeeded();

    await expect(page.locator("#est-apt")).toHaveValue("3");

    await page.locator("#est-in").fill("2027-06-28");
    await page.locator("#est-out").fill("2027-07-08");
    await page.locator("#step-adults-plus").click();
    await page.locator("#step-children-plus").click();

    const normalizedTotal = normalizeDigits(
      await page.locator(".price-breakdown__total").textContent()
    );
    expect(normalizedTotal).toContain("1355");
    expect(normalizedTotal).not.toContain("1305");

    const ecotasaRow = page
      .locator("#pb-rows li")
      .filter({ hasText: /ecotasa|tasa|tax|kurtaxe/i });
    await expect(ecotasaRow).toHaveCount(1);
    expect(normalizeDigits(await ecotasaRow.textContent())).toContain("54");

    const waHref = (await page.locator("#btn-wa").getAttribute("href")) || "";
    expect(waHref).toContain("wa.me/34601983970");
  });
});

/* ==========================================================================
   6. Dual Map Toggle (Illustrated vs Interactive Leaflet Map)
   ========================================================================== */
test.describe("Dual map toggle", () => {
  test("Defaults to illustrated map and toggles interactive Leaflet container cleanly", async ({
    page,
  }) => {
    const pageErrors = [];
    page.on("pageerror", (err) => pageErrors.push(err.message || String(err)));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const btnIllustrated = page.locator("#map-btn-illustrated");
    const btnInteractive = page.locator("#map-btn-interactive");
    const interactiveMap = page.locator("#interactive-map");

    await btnIllustrated.scrollIntoViewIfNeeded();
    await expect(btnIllustrated).toBeVisible();
    await expect(btnInteractive).toBeVisible();
    await expect(btnIllustrated).toHaveAttribute("aria-pressed", "true");
    await expect(btnInteractive).toHaveAttribute("aria-pressed", "false");
    await expect(interactiveMap).toBeHidden();

    // Switch to interactive map (do not fail if external OSM map tiles are slow/blocked)
    await btnInteractive.click();
    await expect(btnInteractive).toHaveAttribute("aria-pressed", "true");
    await expect(btnIllustrated).toHaveAttribute("aria-pressed", "false");
    await expect(interactiveMap).toBeVisible();

    const box = await interactiveMap.boundingBox();
    expect(box, "#interactive-map should render with non-zero dimensions").not.toBeNull();
    expect(box.width).toBeGreaterThan(200);
    expect(box.height).toBeGreaterThan(200);

    // If Leaflet loaded from CDN, assert it initialized the map container cleanly
    const leafletLoaded = await page
      .waitForFunction(() => typeof window.L !== "undefined", null, { timeout: 4000 })
      .then(() => true)
      .catch(() => false);

    if (leafletLoaded) {
      await expect(interactiveMap).toHaveClass(/leaflet-container/);
      await expect(interactiveMap.locator(".leaflet-pane").first()).toBeAttached();
    }

    // Toggle back to illustrated map
    await btnIllustrated.click();
    await expect(btnIllustrated).toHaveAttribute("aria-pressed", "true");
    await expect(btnInteractive).toHaveAttribute("aria-pressed", "false");
    await expect(interactiveMap).toBeHidden();

    expect(pageErrors, "Interactive map toggle should not throw page errors").toEqual([]);
  });
});

/* ==========================================================================
   7. Trust / House Rules & FAQ Accordion
   ========================================================================== */
test.describe("Trust / House Rules & FAQ", () => {
  test("Displays #rules section and opens/closes #faq accordion items cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    // Trust / House Rules section
    const rulesSection = page.locator("#rules");
    await rulesSection.scrollIntoViewIfNeeded();
    await expect(rulesSection).toBeVisible();
    const rulesText = ((await rulesSection.textContent()) || "").trim();
    expect(rulesText.length).toBeGreaterThan(40);

    // FAQ accordion
    const faqSection = page.locator("#faq");
    await faqSection.scrollIntoViewIfNeeded();
    await expect(faqSection).toBeVisible();

    const faqItems = page.locator("#faq-list details.faq-item");
    const count = await faqItems.count();
    expect(count).toBeGreaterThanOrEqual(5);

    const firstItem = faqItems.nth(0);
    const firstSummary = firstItem.locator("summary");
    const firstAnswer = firstItem.locator(".faq-item__answer");

    await expect(firstItem).toHaveJSProperty("open", false);
    await firstSummary.click();
    await expect(firstItem).toHaveJSProperty("open", true);
    await expect(firstAnswer).toBeVisible();

    await firstSummary.click();
    await expect(firstItem).toHaveJSProperty("open", false);

    // Verify a second FAQ item also toggles independently
    const secondItem = faqItems.nth(1);
    await secondItem.locator("summary").click();
    await expect(secondItem).toHaveJSProperty("open", true);
    await secondItem.locator("summary").click();
    await expect(secondItem).toHaveJSProperty("open", false);
  });
});

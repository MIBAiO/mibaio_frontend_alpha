import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page, baseURL }) => {
  const origin = new URL(baseURL).origin;
  await page.route("**/*", (route) =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
  );
});

test("home links to all three products and serves the brochure", async ({ page, request }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("link", { name: /brochure/i }).first()).toBeAttached();
  for (const product of ["Xtension4C", "SmartRemote", "MotionSensor"]) {
    await expect(page.locator(`a[href="/${product}"]`).first()).toBeAttached();
  }
  const brochure = await request.get("/MIBAiO%20Brochure.pdf");
  expect(brochure.ok()).toBe(true);
  expect(brochure.headers()["content-type"]).toContain("application/pdf");
  expect(errors).toEqual([]);
});

for (const [path, name, image] of [
  ["Xtension4C", "Xtension", "/images/product2/X4C-Image.png"],
  ["SmartRemote", "Smart Remote", "/images/Smart-remote.png"],
  ["MotionSensor", "Motion Sensor", "/images/Motion-Sensor.png"],
]) {
  test(`${name} opens directly and through its old link`, async ({ page, request }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`/#/${path}?source=legacy`);
    await expect(page).toHaveURL(new RegExp(`/${path}\\?source=legacy$`));
    await expect(page.getByRole("link", { name: /ask on whatsapp/i }).first()).toBeVisible();
    const photo = page.locator(`img[src="${image}"]`).first();
    await expect(photo).toBeAttached();
    await expect.poll(() => photo.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
    const media = await request.get(image);
    expect(media.headers()["content-type"]).toContain("image/png");
    await page.goto(`/${path}/`);
    await expect(page.getByRole("link", { name: /ask on whatsapp/i }).first()).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://www.mibaio.in/${path}`);
    await expect(page.locator(".showcase-product-details h2")).toHaveText([
      "Compatibility", "Installation", "What’s in the box", "Price",
    ]);
    expect(errors).toEqual([]);
  });
}

test("each room scene responds to Try it with reduced motion enabled", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("checkbox", { name: "Reduce motion" }).check();
  const stages = page.getByRole("group", { name: "Choose a scene" });
  for (const [name, status, asset] of [
    ["Xtension 4C", "Fan running", "room-fan.webp"],
    ["Smart Remote", "AC on · 24 °C", "room-ac.webp"],
    ["Motion Sensor", "Motion detected · Light on", "room-light.webp"],
  ]) {
    await stages.getByRole("button", { name }).click();
    await page.getByRole("button", { name: /try it/i }).click();
    await expect(page.getByRole("status")).toHaveText(status);
    const image = page.locator(`.showcase-room img[src$="/${asset}"]`);
    await expect.poll(() => image.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
    await expect(image).toHaveCSS("transition-duration", "0s");
  }
});

test("desktop scroll selects each scene while the room stays sticky", async ({ page, isMobile }) => {
  test.skip(isMobile, "Mobile uses the scene controls");
  await page.goto("/");
  await expect(page.locator(".showcase-stage")).toHaveCSS("position", "sticky");
  for (const [id, name] of [["ac", "Smart Remote"], ["light", "Motion Sensor"]]) {
    await page.locator(`#scene-${id}`).evaluate((step) => step.scrollIntoView({ block: "center" }));
    await expect(page.getByRole("group", { name: "Choose a scene" }).getByRole("button", { name })).toHaveAttribute("aria-pressed", "true");
  }
});

test("landing links ease to sections and Contact shows its loading state", async ({ page }) => {
  await page.route(/\/assets\/LegacyApp-[^/]+\.js$/, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    await route.continue();
  });
  await page.goto("/");

  await page.evaluate(() => {
    window.scrollPositions = [];
    window.addEventListener("scroll", () => window.scrollPositions.push(window.scrollY));
  });
  await page.getByRole("link", { name: "Explore the room" }).click();
  await expect(page).toHaveURL(/#room-demo$/);
  await expect.poll(() => page.evaluate(() => new Set(window.scrollPositions).size)).toBeGreaterThan(3);

  const nav = page.locator("#showcase-navigation nav");
  const menu = page.getByRole("button", { name: "Menu" });
  async function activate(name) {
    if (await menu.isVisible()) await menu.click();
    await nav.getByRole("link", { name }).click();
  }
  await nav.evaluate((element) => { element.dataset.navigationCheck = "shared"; });
  await activate("Products");
  await expect(page).toHaveURL(/#products$/);
  await expect.poll(() => page.locator("#products").evaluate((section) => {
    const margin = parseFloat(getComputedStyle(section).scrollMarginTop);
    const end = document.documentElement.scrollHeight - window.innerHeight;
    const destination = Math.max(0, Math.min(window.scrollY + section.getBoundingClientRect().top - margin, end));
    return Math.abs(window.scrollY - destination);
  })).toBeLessThan(4);
  await activate("The demo");
  await expect(page).toHaveURL(/#room-demo$/);
  await activate("Contact");
  await expect(page.locator(".site-route-loading")).toBeVisible();
  await expect(page).toHaveURL(/\/contact_us$/);
  await expect(page.getByText(/The contact form is temporarily unavailable/)).toBeVisible();
  await expect(page.getByText("Permanently closed")).toHaveCSS("color", "rgb(255, 133, 133)");
  await expect(nav).toHaveAttribute("data-navigation-check", "shared");
  await expect(page.getByRole("contentinfo")).toHaveCount(1);
});

test("portrait navigation opens as a compact menu", async ({ page }) => {
  test.skip(page.viewportSize().width >= 768, "This menu is used on narrow screens");
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await expect(nav).toHaveCount(0);
  await menu.tap();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(nav.getByRole("link", { name: "Products" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(nav).toHaveCount(0);
});

test("a 915 by 412 touch viewport keeps the room pinned and moves the story", async ({ browser, baseURL, isMobile }) => {
  test.skip(isMobile, "The Galaxy landscape viewport is set explicitly");
  const page = await browser.newPage({ viewport: { width: 915, height: 412 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3 });
  try {
    const origin = new URL(baseURL).origin;
    await page.route("**/*", (route) =>
      new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
    );
    await page.goto(baseURL);
    const stage = page.locator(".showcase-stage");
    const first = page.locator("#scene-fan");
    const tabs = page.getByRole("group", { name: "Choose a scene" });
    await expect(stage).toHaveCSS("position", "sticky");
    await first.evaluate((element) => element.scrollIntoView({ block: "center" }));
    await page.evaluate(() => window.scrollBy(0, 75));
    await expect(tabs.getByRole("button", { name: "Xtension 4C" })).toHaveAttribute("aria-pressed", "true");
    await expect.poll(() => stage.evaluate((element) => element.getBoundingClientRect().top)).toBeLessThanOrEqual(10);
    await expect.poll(() => stage.evaluate((element) => element.getBoundingClientRect().bottom)).toBeLessThanOrEqual(412);
    const start = await first.evaluate((element) => element.style.getPropertyValue("--scene-drift"));
    await page.evaluate(() => window.scrollBy(0, 60));
    await expect.poll(() => first.evaluate((element) => element.style.getPropertyValue("--scene-drift"))).not.toBe(start);
    await expect.poll(() => stage.evaluate((element) => element.getBoundingClientRect().top)).toBeLessThanOrEqual(10);
    await page.locator("#scene-ac").evaluate((element) => element.scrollIntoView({ block: "center" }));
    await expect(tabs.getByRole("button", { name: "Smart Remote" })).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("checkbox", { name: "Reduce motion" }).check();
    await expect(stage).toHaveCSS("position", "static");
    await expect(first.locator(".showcase-step-copy")).toHaveCSS("transform", "none");
  } finally {
    await page.close();
  }
});

test("the charcoal shell fits the viewport across shared pages", async ({ page }) => {
  for (const route of ["/", "/Xtension4C", "/contact_us", "/faq", "/privacyPolicyApp"]) {
    await page.goto(route);
    await expect(page.locator(".site-route-loading")).toHaveCount(0);
    await expect(page.locator(".site-route-enter")).toBeVisible();
    await expect(page.locator("#showcase-navigation nav")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    await expect(page.locator(".showcase")).toHaveCSS("background-color", "rgb(24, 24, 24)");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize().width);
  }
});

test("public mode keeps account routes and contact submissions offline", async ({ page }) => {
  const apiRequests = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (/^(5500|5000)$/.test(url.port) || /^\/(api|payment|shiprocket|contactus|subscribe)(\/|$)/.test(url.pathname)) {
      apiRequests.push(request.url());
    }
  });
  await page.goto("/contact_us");
  await expect(page.getByText("The contact form is temporarily unavailable.")).toBeVisible();
  await expect(page.getByRole("link", { name: "contact@mibaio.in" }).first()).toBeVisible();
  await page.goto("/checkoutnew");
  await expect(page.getByRole("heading", { name: "Online services are temporarily unavailable" })).toBeVisible();
  expect(apiRequests).toEqual([]);
});

test("the About page shows compact testimonials and retires the Team page", async ({ page, request }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/about_us");
  await expect(page).toHaveTitle("About Us | MIBAiO");
  await expect(page.getByRole("heading", { name: "Meet our team" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Our team", exact: true })).toHaveCount(0);
  const testimonials = page.getByRole("region", { name: "What our customers say" });
  await expect(testimonials.locator("blockquote")).toHaveCount(3);
  await expect(testimonials.locator("img").first()).toHaveCSS("width", "44px");
  for (const path of ["/our_team", "/our-team", "/#/our_team"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/about_us$/);
    await expect(testimonials).toBeVisible();
  }
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("/our_team");
  expect(errors).toEqual([]);
});

test("sitemap pages render distinct search metadata and a main heading", async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Metadata is shared across viewports");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), (match) => new URL(match[1]));
  const titles = new Set();
  const descriptions = new Set();
  expect(urls.length).toBeGreaterThan(0);
  for (const url of urls) {
    await page.goto(url.pathname);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url.href);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index,follow");
    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute("content", /\S/);
    descriptions.add(await description.getAttribute("content"));
    titles.add(await page.title());
  }
  expect(descriptions.size).toBe(urls.length);
  expect(titles.size).toBe(urls.length);
  await page.goto("/checkoutnew");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex,follow");
});

test("testimonials fit side by side at the landscape iPad size", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "tablet", "Uses the landscape tablet viewport");
  await page.setViewportSize({ width: 1180, height: 820 });
  await page.goto("/about_us");
  const cards = page.locator(".about-testimonial");
  await expect(cards).toHaveCount(3);
  const boxes = await cards.evaluateAll((elements) => elements.map((card) => {
    const { top, height } = card.getBoundingClientRect();
    return { top, height };
  }));
  expect(new Set(boxes.map((box) => box.top)).size).toBe(1);
  expect(Math.max(...boxes.map((box) => box.height))).toBeLessThan(260);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1180);
});

test("release rules point to static metadata, private pages and a noindex 404", async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Checks the shared release artifact");
  const rules = JSON.parse(await readFile("amplify-rewrites.json", "utf8"));
  expect(new Set(rules.map(({ source }) => source)).size).toBe(rules.length);
  expect(rules.at(-1)).toEqual({ source: "/<*>", status: "404", target: "/404.html" });
  expect(rules.find(({ source }) => source === "/our_team")).toEqual({ source: "/our_team", status: "301", target: "/about_us" });
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const { pathname } = new URL(url);
    const rule = rules.find(({ source }) => source === pathname);
    if (pathname !== "/") expect(rule?.status).toBe("200");
    const html = await (await request.get(rule?.target || "/")).text();
    expect(html).toContain('rel="canonical" href="' + url + '"');
    expect(html).toContain('property="og:url" content="' + url + '"');
    expect(html).toContain('name="robots" content="index,follow"');
  }
  const privateTarget = rules.find(({ source }) => source === "/checkoutnew").target;
  expect(await (await request.get(privateTarget)).text()).toContain('name="robots" content="noindex,follow"');
  const errorPage = await (await request.get("/404.html")).text();
  expect(errorPage).toContain('name="robots" content="noindex,follow"');
  expect(errorPage).toContain("<h1>Page not found</h1>");
  for (const archive of ["/lhz83a7a3spmyt22ryi8.zip", "/images/aboutusimages.zip"]) {
    expect((await request.get(archive, { headers: { accept: "application/zip" } })).status()).toBe(404);
  }
});

test("Careers offers a working email link without advertising unverified vacancies", async ({ page }) => {
  await page.goto("/careers");
  await expect(page.getByRole("heading", { name: "Careers" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Email MIBAiO" })).toHaveAttribute("href", /^mailto:contact@mibaio\.in/);
  await expect(page.getByText("6 hours ago")).toHaveCount(0);
});

import assert from "node:assert/strict";

// Live commercial-path check. Does not call Amazon or any other retailer.
const base = new URL(process.env.WATCH_BASE_URL ?? "https://filterfitguide.com");
assert.ok(
  ["filterfitguide.com", "127.0.0.1"].includes(base.hostname),
  `refusing to watch ${base.hostname}`,
);

async function read(path) {
  const response = await fetch(new URL(path, base), {
    redirect: "error",
    signal: AbortSignal.timeout(15000),
    headers: { "user-agent": "FilterFitProductionWatch/1.0" },
  });
  assert.equal(response.status, 200, `${path} returned ${response.status}`);
  return response.text();
}

const sitemap = await read("/sitemap.xml");
const origin = "https://filterfitguide.com";
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => {
  const url = new URL(loc);
  assert.equal(url.origin, origin);
  assert.match(url.pathname, /^\/[a-z0-9.-]*$/);
  return url.pathname;
});
const sizes = paths.filter(path => path.endsWith("-furnace-filters"));
assert.ok(new Set(sizes).size >= 20, "size guides missing from sitemap");
assert.ok(paths.includes("/"), "homepage missing from sitemap");

const parts = new Map([
  ["/aprilaire-filter-lookup", 10],
  ["/levoit-replacement-filters", 12],
  ["/ridgid-vacuum-filters-and-bags", 13],
  ["/everydrop-refrigerator-water-filters", 14],
  ["/miele-vacuum-bags-and-filters", 14],
]);
for (const route of parts.keys()) assert.ok(paths.includes(route), route + " missing from sitemap");
let links = 0;
for (const path of paths) {
  const html = await read(path);
  const canonical = path === "/" ? origin : origin + path;
  assert.ok(html.includes(`rel="canonical" href="${canonical}"`) ||
    (path === "/" && html.includes(`rel="canonical" href="${origin}/"`)), `${path} canonical missing`);
  if (path === "/about" || path === "/privacy") continue;
  const searches = [...html.matchAll(/<a\b([^>]*?)href="(https:\/\/www\.amazon\.com\/[^"]+)"([^>]*)>/g)];
  assert.ok(searches.length, `${path}: Amazon links missing`);
  const disclosure = html.indexOf("As an Amazon Associate I earn from qualifying purchases");
  assert.ok(disclosure >= 0 && disclosure < searches[0].index, `${path}: disclosure not before links`);
  const queries = new Set();
  for (const [, before, href, after] of searches) {
    const url = new URL(href.replaceAll("&amp;", "&"));
    assert.equal(url.pathname, "/s", path);
    assert.deepEqual(url.searchParams.getAll("tag"), ["laqaer-20"], path);
    assert.match(before + after, /rel="[^"]*\bsponsored\b/, path);
    assert.ok(url.searchParams.get("k")?.trim(), path);
    queries.add(url.searchParams.get("k"));
    links++;
  }
  if (parts.has(path)) assert.equal(queries.size, parts.get(path), path);
  if (sizes.includes(path)) {
    const size = path.slice(1, -"-furnace-filters".length);
    const quickPickFaces = new Set(["16x25x1", "20x20x1", "20x20x4", "20x25x4"]);
    assert.ok(html.includes("Compare two actual sizes"), path);
    assert.equal(searches.length, quickPickFaces.has(size) ? 6 : 3, path);
    for (const merv of [8, 11, 13]) {
      assert.ok(queries.has(`${size} merv ${merv} furnace filter`), `${path}: MERV ${merv}`);
      if (quickPickFaces.has(size)) {
        assert.ok(
          queries.has(`${size} merv ${merv} furnace filter multi pack`),
          `${path}: MERV ${merv} multi-pack`,
        );
      }
    }
  }
}
console.log(`PASS: ${base.origin} (${paths.length} pages, ${sizes.length} sizes, ${links} Amazon links)`);

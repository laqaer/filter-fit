import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { relative } from "node:path";
import vm from "node:vm";
import ts from "typescript";

// Exercise the actual, dependency-free selector without adding a runtime loader.
const source = readFileSync("lib/filters.ts", "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
});
const sandbox = { exports: {} };
vm.runInNewContext(compiled.outputText, sandbox, { timeout: 1000 });
const { faceSizes, depths, mervOptions, recommend, sizeChart } = sandbox.exports;
const catalog = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync("lib/catalog.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText, catalog, { timeout: 1000 });
const { airCabinets, purifiers, matchingParts } = catalog.exports;
assert.equal(matchingParts(purifiers, " Levoit! ").length, purifiers.length);
assert.equal(matchingParts(airCabinets, "April Aire").length, airCabinets.length);
assert.equal(matchingParts(airCabinets, "Levoit 210").length, 0);
assert.equal(matchingParts(purifiers, "AprilAire").length, 0);
assert.equal(matchingParts(purifiers, "...").length, 0);
for (const name of ["Core 300S", "Core 300S-P", "Levoit Core 300S-P", "300S"]) {
  const selected = matchingParts(purifiers, name);
  assert.equal(selected.length, 1);
  assert.ok(selected[0].option.includes("two-pack"));
}
assert.equal(matchingParts(airCabinets, "1210").length, 2);
assert.equal(matchingParts(airCabinets, "210").length, 1);
assert.equal(matchingParts(airCabinets, "AprilAire 210")[0].id, "uk211");
assert.equal(matchingParts(purifiers, "7000X").length, 0);

const homeCatalog = { exports: {} };
vm.runInNewContext(ts.transpileModule(readFileSync("lib/household.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText, homeCatalog, { timeout: 1000 });
const { ridgid, everydrop, miele, findParts } = homeCatalog.exports;
for (const [collection, count] of [[ridgid, 13], [everydrop, 14], [miele, 14]]) {
  const { parts, choices } = collection;
  assert.equal(parts.length, count);
  assert.equal(new Set(parts.map(p => p.code)).size, count);
  for (const part of parts) {
    assert.ok(part.source.startsWith("https://") && part.search.includes(part.code));
    assert.ok(part.fits.length && part.fits.every(name => choices.some(c => c.label === name)));
    assert.ok(findParts(parts, "", "", part.code).includes(part));
  }
  for (const { label } of choices) assert.ok(findParts(parts, label, "", "").length);
  assert.equal(findParts(parts, "", "", "not a part").length, 0);
  assert.equal(findParts(parts, "", "", "---").length, 0);
}
const codes = (guide, model, type = "", code = "") =>
  Array.from(findParts(guide.parts, model, type, code), p => p.code);
assert.deepEqual(codes(ridgid, "HD0600", "Dry dust bag"), ["VF3501"]);
assert.deepEqual(codes(ridgid, "WD0670", "Dry dust bag"), ["VF3503"]);
assert.deepEqual(codes(ridgid, "WD0670", "HEPA filter"), []);
assert.deepEqual(codes(ridgid, "11 gal", "Dry dust bag"), []);
assert.deepEqual(codes(ridgid, "HD0600", "", "VF-3503"), []);
assert.deepEqual(codes(ridgid, "WD4070", "", "vf-38 00"), ["VF3800"]);
for (const { code, relatedCode } of everydrop.parts) {
  const matches = codes(everydrop, "", "", code.toLowerCase());
  assert.deepEqual(matches.sort(), [code, relatedCode].sort());
}
assert.deepEqual(codes(everydrop, "", "Two-pack", "EDR6D1"), ["EDR6V2P"]);
assert.deepEqual(codes(everydrop, "Filter 4 · Green", "", "EDR1RXD1"), []);
assert.deepEqual(codes(miele, "Classic C1"), ["12618920", "12901900"]);
assert.deepEqual(codes(miele, "Compact C1"), ["12901920", "12911290"]);
assert.deepEqual(codes(miele, "Complete C1"), ["12901920"]);
assert.deepEqual(codes(miele, "Guard M1", "TU"), []);
assert.equal(codes(miele, "Guard S1", "TU").length, 4);
console.log("PASS: 41 part records, model exceptions, filters and paired cartridge codes");

const guide = "/16x25x4-furnace-filters";
const face14 = "/14x20x1-furnace-filters";
const face20x30 = "/20x30x1-furnace-filters";
const face24x24 = "/24x24x1-furnace-filters";
const face24x30 = "/24x30x1-furnace-filters";
const cabinetGuides = {
  "16x20": "/16x20x4-furnace-filters",
  "16x25": "/16x25x4-furnace-filters",
  "20x20": "/20x20x4-furnace-filters",
  "20x25": "/20x25x4-furnace-filters",
  "20x30": "/20x30x4-furnace-filters",
};
let cases = 0;

const guidesSource = readFileSync("lib/guides.ts", "utf8");
const guidesCompiled = ts.transpileModule(guidesSource, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
});
const guidesSandbox = { exports: {} };
vm.runInNewContext(guidesCompiled.outputText, guidesSandbox, { timeout: 1000 });
const { guides } = guidesSandbox.exports;
for (const href of [face14, face20x30, face24x24, face24x30, "/12x24x1-furnace-filters", "/change-furnace-filter-before-the-holidays", guide, ...Object.values(cabinetGuides)]) {
  assert.ok(guides.some((item) => item.href === href), `guides registry must include ${href}`);
}

const gapPages = {
  "/11.5x11.5x1-furnace-filters": {
    face: "11.5x11.5x1",
    must: ["11.5 × 11.5 × 0.75", "https://filterbuy.com/air-filters/11-5x11-5x1/"],
    cabinet: false,
  },
  "/13.25x13.25x4-furnace-filters": {
    face: "13.25x13.25x4",
    must: [
      "13.25 × 13.25 × 3.63",
      "https://filterbuy.com/air-filters/13-25x13-25x4/merv-8/",
      "not a compatibility range",
      "all three actual dimensions",
      "same pad",
    ],
    cabinet: true,
  },
  "/8x20x4-furnace-filters": {
    face: "8x20x4",
    must: [
      "8.0 × 20.0 × 3.63",
      "https://filterbuy.com/air-filters/8x20x4/",
      "not a compatibility range",
      "all three actual dimensions",
      "same pad",
    ],
    cabinet: true,
  },
  "/11.25x11.25x4-furnace-filters": {
    face: "11.25x11.25x4",
    must: [
      "11.25 × 11.25 × 3.63",
      "https://filterbuy.com/air-filters/11-25x11-25x4/",
      "not a compatibility range",
      "all three actual dimensions",
      "same pad",
    ],
    cabinet: true,
  },
  "/17.25x23.25x4-furnace-filters": {
    face: "17.25x23.25x4",
    must: [
      "17.25 × 23.25 × 3.63",
      "https://filterbuy.com/air-filters/17-25x23-25x4/",
      "not a compatibility range",
      "all three actual dimensions",
      "same pad",
    ],
    cabinet: true,
  },
};
const lengthPages = [
  ...Object.keys(gapPages),
  "/16x20x4-furnace-filters",
  "/16x25x4-furnace-filters",
  "/change-furnace-filter-before-the-holidays",
];
for (const href of lengthPages) {
  assert.ok(guides.some((item) => item.href === href), `guides registry must include ${href}`);
  const pageSource = readFileSync(`app${href}/page.tsx`, "utf8");
  const pageTitle = pageSource.match(/const title = "([^"]+)"/);
  const pageDescription = pageSource.match(/const description =\n  "([^"]+)"/);
  assert.ok(pageTitle && pageDescription, `${href}: title and description constants`);
  const renderedTitle = `${pageTitle[1]} · FilterFit`;
  assert.ok(
    renderedTitle.length >= 30 && renderedTitle.length <= 65,
    `${href}: rendered title length ${renderedTitle.length}`,
  );
  assert.ok(
    pageDescription[1].length >= 70 && pageDescription[1].length <= 160,
    `${href}: description length ${pageDescription[1].length}`,
  );
}
for (const [href, spec] of Object.entries(gapPages)) {
  const pageSource = readFileSync(`app${href}/page.tsx`, "utf8");
  assert.match(pageSource, /manufacturer-specific/);
  assert.match(pageSource, /data-sheet/);
  assert.doesNotMatch(pageSource, /therefore raises resistance unless/);
  assert.doesNotMatch(pageSource, /amazon\.com|B0[A-Z0-9]{8}/);
  assert.equal(pageSource.split("<AmazonShopExamples").length - 1, 1);
  const shopAt = pageSource.indexOf("<AmazonShopExamples");
  const brandsAt = pageSource.indexOf("Brand classes, not a leaderboard");
  assert.ok(shopAt > 0 && brandsAt > shopAt, `${href}: shop links must precede the brand essay`);
  assert.match(pageSource, new RegExp(`face="${spec.face}"`));
  for (const text of spec.must) assert.match(pageSource, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  if (spec.cabinet) assert.doesNotMatch(pageSource, /3⅝–4⅜/);
  const row = sizeChart.find((item) => item.nominal === spec.face.replaceAll("x", "×"));
  assert.ok(row, `size chart must include ${spec.face}`);
}

for (const face of faceSizes) {
  for (const { inches } of depths) {
    for (const { value } of mervOptions) {
      const result = recommend(face.id, inches, value);
      const expected = face.id === "16x25" && inches === 4;
      assert.equal(result.related.includes(guide), expected,
        `${face.id}, depth ${inches}, MERV ${value}: incorrect cabinet guide`);
      if (face.id === "16x25" && inches === 1) {
        assert.ok(result.related.includes("/16x25x1-furnace-filters"),
          "The existing one-inch guide must remain reachable");
      }
      if (face.id === "12x24" && inches === 1) {
        assert.ok(result.related.includes("/12x24x1-furnace-filters"),
          "The 12×24 one-inch guide must be reachable from the picker");
      }
      assert.equal(
        result.related.includes(face14),
        face.id === "14x20" && inches === 1,
        `${face.id}, depth ${inches}, MERV ${value}: incorrect 14×20 guide`,
      );
      assert.equal(
        result.related.includes(face20x30),
        face.id === "20x30" && inches === 1,
        `${face.id}, depth ${inches}, MERV ${value}: incorrect 20×30 guide`,
      );
      assert.equal(
        result.related.includes(face24x24),
        face.id === "24x24" && inches === 1,
        `${face.id}, depth ${inches}, MERV ${value}: incorrect 24×24 guide`,
      );
      assert.equal(
        result.related.includes(face24x30),
        face.id === "24x30" && inches === 1,
        `${face.id}, depth ${inches}, MERV ${value}: incorrect 24×30 guide`,
      );
      for (const [cabinetFace, cabinetHref] of Object.entries(cabinetGuides)) {
        assert.equal(
          result.related.includes(cabinetHref),
          face.id === cabinetFace && inches === 4,
          `${face.id}, depth ${inches}, MERV ${value}: incorrect ${cabinetHref}`,
        );
      }
      assert.equal(new Set(result.related).size, result.related.length,
        "Related guides must not contain duplicates");
      cases += 1;
    }
  }
}
assert.ok(cases > 0, "The selector matrix must not be empty");

const face14Page = readFileSync(`app${face14}/page.tsx`, "utf8");
assert.doesNotMatch(face14Page, /therefore raises resistance unless/);
assert.match(face14Page, /manufacturer-specific/);
assert.match(face14Page, /data sheet/);
const face20x30Page = readFileSync(`app${face20x30}/page.tsx`, "utf8");
assert.doesNotMatch(face20x30Page, /therefore raises resistance unless/);
assert.match(face20x30Page, /manufacturer-specific/);
assert.match(face20x30Page, /data sheet/);
const face24x24Page = readFileSync(`app${face24x24}/page.tsx`, "utf8");
assert.doesNotMatch(face24x24Page, /therefore raises resistance unless/);
assert.match(face24x24Page, /manufacturer-specific/);
assert.match(face24x24Page, /data sheet/);
assert.match(face24x24Page, /23½ × 23½ × ¾/);
assert.doesNotMatch(face24x24Page, /23½[–-]|¾[–-]/);
assert.doesNotMatch(face24x24Page, /amazon\.com|B0[A-Z0-9]{8}/);
assert.match(face24x24Page, /face="24x24x1"/);
assert.equal(face24x24Page.split("<AmazonShopExamples").length - 1, 1);
const shopAt24sq = face24x24Page.indexOf("<AmazonShopExamples");
const brandsAt24sq = face24x24Page.indexOf("Brand classes, not a leaderboard");
assert.ok(shopAt24sq > 0 && brandsAt24sq > shopAt24sq, "24×24 shop links must precede the brand essay");
assert.match(face24x24Page, /href="\/20x20x1-furnace-filters"/);
assert.match(face24x24Page, /href="\/20x25x1-furnace-filters"/);
assert.match(face24x24Page, /href="\/24x30x1-furnace-filters"/);
const face24x30Page = readFileSync(`app${face24x30}/page.tsx`, "utf8");
assert.doesNotMatch(face24x30Page, /therefore raises resistance unless/);
assert.match(face24x30Page, /manufacturer-specific/);
assert.match(face24x30Page, /data sheet/);
assert.match(face24x30Page, /23½ × 29½ × ¾/);
assert.doesNotMatch(face24x30Page, /23½[–-]|29½[–-]|¾[–-]/);
assert.doesNotMatch(face24x30Page, /amazon\.com|B0[A-Z0-9]{8}/);
assert.match(face24x30Page, /face="24x30x1"/);
assert.equal(face24x30Page.split("<AmazonShopExamples").length - 1, 1);
const shopAt24 = face24x30Page.indexOf("<AmazonShopExamples");
const brandsAt24 = face24x30Page.indexOf("Brand classes, not a leaderboard");
assert.ok(shopAt24 > 0 && brandsAt24 > shopAt24, "24×30 shop links must precede the brand essay");
const row = sizeChart.find((item) => item.nominal === "16×25×4");
assert.ok(row, "The shared size chart must include the media-cabinet row");
assert.match(row.typicalActual, /3⅝–4⅜/);
assert.match(row.typicalActual, /not a compatibility range/);
assert.match(row.notes, /all three actual dimensions/);
const page = readFileSync(`app${guide}/page.tsx`, "utf8");
assert.match(page, /all three actual dimensions/);
assert.match(page, /not a compatibility range/);
assert.doesNotMatch(page, /actual size near 15⅜–15⅞ × 24⅜–24⅞ × 3¾/);

const page20x25x4 = readFileSync("app/20x25x4-furnace-filters/page.tsx", "utf8");
assert.match(page20x25x4, /furnace filters and air filters are the same pad/);
assert.match(page20x25x4, /Depth examples span\s+roughly/);
assert.match(page20x25x4, /3⅝–4⅜/);
assert.match(page20x25x4, /not a compatibility range/);
assert.doesNotMatch(page20x25x4, /19⅜–19⅞ × 24⅜–24⅞ × 3¾/);
assert.doesNotMatch(page20x25x4, /actual size near /);
assert.doesNotMatch(page20x25x4, /carryover from/);
const row20x25x4 = sizeChart.find((item) => item.nominal === "20×25×4");
assert.ok(row20x25x4, "The shared size chart must include 20×25×4");
assert.match(row20x25x4.typicalActual, /3⅝–4⅜/);
assert.doesNotMatch(row20x25x4.typicalActual, /19⅜/);
const guide20x25x4 = guides.find((item) => item.href === "/20x25x4-furnace-filters");
assert.match(guide20x25x4.title, /furnace and air filters/);
assert.match(guide20x25x4.description, /same pad/);

const page16x20x4 = readFileSync("app/16x20x4-furnace-filters/page.tsx", "utf8");
assert.match(page16x20x4, /furnace filters and air filters are the same pad/);
assert.match(page16x20x4, /Depth examples span\s+roughly/);
assert.match(page16x20x4, /3⅝–4⅜/);
assert.match(page16x20x4, /not a compatibility range/);
assert.match(page16x20x4, /all three actual dimensions/);
assert.doesNotMatch(page16x20x4, /15⅜–15⅞ × 19⅜–19⅞ × 3¾/);
assert.doesNotMatch(page16x20x4, /15½–15⅞ × 19½–19⅞/);
assert.doesNotMatch(page16x20x4, /<strong>[^<]*15[^<]*×[^<]*19/);
assert.doesNotMatch(page16x20x4, /actual size near /);
assert.doesNotMatch(page16x20x4, /carryover from/);
const row16x20x4 = sizeChart.find((item) => item.nominal === "16×20×4");
assert.ok(row16x20x4, "The shared size chart must include 16×20×4");
assert.match(row16x20x4.typicalActual, /3⅝–4⅜/);
assert.doesNotMatch(row16x20x4.typicalActual, /15⅜/);
assert.doesNotMatch(row16x20x4.typicalActual, /15½/);
const guide16x20x4 = guides.find((item) => item.href === "/16x20x4-furnace-filters");
assert.match(guide16x20x4.title, /furnace and air filters/);
assert.match(guide16x20x4.description, /same pad/);
const oneInch16x20 = recommend("16x20", 1, 11);
assert.ok(oneInch16x20.related.includes("/16x20x1-furnace-filters"));
assert.equal(oneInch16x20.related.includes("/16x20x4-furnace-filters"), false);
const fourInch16x20 = recommend("16x20", 4, 13);
assert.ok(fourInch16x20.related.includes("/16x20x4-furnace-filters"));
assert.equal(fourInch16x20.related.includes("/16x20x1-furnace-filters"), false);

const page20x30x4 = readFileSync("app/20x30x4-furnace-filters/page.tsx", "utf8");
assert.match(page20x30x4, /furnace filters and air filters are the same pad/);
assert.match(page20x30x4, /Depth examples span\s+roughly/);
assert.match(page20x30x4, /3⅝–4⅜/);
assert.match(page20x30x4, /not a compatibility range/);
assert.match(page20x30x4, /all three actual dimensions/);
assert.match(page20x30x4, /href="\/20x30x1-furnace-filters"/);
assert.match(page20x30x4, /href="\/20x25x4-furnace-filters"/);
assert.match(page20x30x4, /href="\/16x25x4-furnace-filters"/);
assert.doesNotMatch(page20x30x4, /19⅜–19⅞ × 29⅜–29⅞ × 3¾/);
assert.doesNotMatch(page20x30x4, /19½ × 29½ × 3¾/);
assert.doesNotMatch(page20x30x4, /actual size near /);
assert.doesNotMatch(page20x30x4, /carryover from/);
assert.doesNotMatch(page20x30x4, /24x30x4-furnace-filters/);
assert.doesNotMatch(page20x30x4, /amazon\.com|B0[A-Z0-9]{8}/);
const row20x30x4 = sizeChart.find((item) => item.nominal === "20×30×4");
assert.ok(row20x30x4, "The shared size chart must include 20×30×4");
assert.match(row20x30x4.typicalActual, /3⅝–4⅜/);
assert.doesNotMatch(row20x30x4.typicalActual, /19⅜/);
assert.doesNotMatch(row20x30x4.typicalActual, /29½/);
const guide20x30x4 = guides.find((item) => item.href === "/20x30x4-furnace-filters");
assert.match(guide20x30x4.title, /furnace and air filters/);
assert.match(guide20x30x4.description, /same pad/);
for (const { nominal } of sizeChart) {
  const href = `/${nominal.replaceAll("×", "x")}-furnace-filters`;
  assert.ok(guides.some(g => g.href === href), `size chart must link a guide for ${nominal}`);
  assert.ok(existsSync(`app${href}/page.tsx`));
}

const measurements = ts.transpileModule(readFileSync("lib/measurements.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
});
const measurementSandbox = { exports: {} };
vm.runInNewContext(measurements.outputText, measurementSandbox, { timeout: 1000 });
const { dimensions, compareDimensions } = measurementSandbox.exports;
const reference = dimensions("19½ × 24½ × 3⅝");
assert.deepEqual([...reference], [19.5, 24.5, 3.625]);
for (const same of ['19.5" X 24.5" X 3.625"', '19 1/2 x 24-1/2 x 3 5/8', '19.5 x 24.5 x 3.625 in']) {
  assert.equal(compareDimensions(reference, dimensions(same)).length, 0);
}
for (const invalid of ["", "19x24", "0x1x1", "19x-3x4", "1/0x24x3", "20x25x4x4", "1.2.3x4x5", "20x20x1/1"]) {
  assert.equal(dimensions(invalid), null, invalid);
}
assert.deepEqual([...compareDimensions(reference, dimensions("19.5x24.5x3.63"))], ["depth"]);
assert.deepEqual([...compareDimensions(reference, dimensions("24.5x19.5x4"))], ["width", "height", "depth"]);

const oneInch20x30 = recommend("20x30", 1, 11);
assert.ok(oneInch20x30.related.includes("/20x30x1-furnace-filters"));
assert.equal(oneInch20x30.related.includes("/20x30x4-furnace-filters"), false);
const fourInch20x30 = recommend("20x30", 4, 13);
assert.ok(fourInch20x30.related.includes("/20x30x4-furnace-filters"));
assert.equal(fourInch20x30.related.includes("/20x30x1-furnace-filters"), false);

for (const nominal of ["16×20×4", "20×20×4", "20×25×4", "20×30×4"]) {
  const cabinetRow = sizeChart.find((item) => item.nominal === nominal);
  assert.ok(cabinetRow, `size chart must include ${nominal}`);
  assert.match(cabinetRow.typicalActual, /not a compatibility range/);
  assert.match(cabinetRow.notes, /all three actual dimensions/);
  assert.doesNotMatch(cabinetRow.typicalActual, /19⅜|15⅜/);
}

for (const [cabinetFace, cabinetHref] of Object.entries(cabinetGuides)) {
  const cabinetPage = readFileSync(`app${cabinetHref}/page.tsx`, "utf8");
  assert.match(cabinetPage, /manufacturer-specific/);
  assert.match(cabinetPage, /data-sheet/);
  assert.match(cabinetPage, /not a compatibility range/);
  assert.doesNotMatch(cabinetPage, /therefore raises resistance unless/);
  const shopAt = cabinetPage.indexOf("<AmazonShopExamples");
  const brandsAt = cabinetPage.indexOf("Brand classes, not a leaderboard");
  assert.ok(shopAt > 0 && brandsAt > shopAt, `${cabinetHref}: shop links must precede the brand essay`);
  assert.equal(
    cabinetPage.split("<AmazonShopExamples").length - 1,
    1,
    `${cabinetHref}: exactly one shop block`,
  );
  assert.match(cabinetPage, new RegExp(`face="${cabinetFace}x4"`));
}

const amazonSource = readFileSync("lib/amazon.ts", "utf8");
const amazonCompiled = ts.transpileModule(amazonSource, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
});
const amazonSandbox = { exports: {}, URLSearchParams };
vm.runInNewContext(amazonCompiled.outputText, amazonSandbox, { timeout: 1000 });
const picked = new URL(amazonSandbox.exports.amazonSearchUrl("16x25x1 merv 11 furnace filter", "ff-picker-16x25x1-merv11"));
assert.equal(picked.searchParams.get("tag"), "laqaer-20");
assert.equal(picked.searchParams.get("k"), "16x25x1 merv 11 furnace filter");
assert.equal(picked.searchParams.get("ascsubtag"), "ff-picker-16x25x1-merv11");
assert.equal(picked.hostname, "www.amazon.com");
assert.equal(picked.pathname, "/s");

const pickerSource = readFileSync("components/decision-tree.tsx", "utf8");
assert.match(pickerSource, /amazonSearchUrl\(/);
assert.match(pickerSource, /As an Amazon Associate I earn from qualifying purchases/);
assert.match(pickerSource, /ascsubtag|ff-picker-/);

const quickPickPages = [
  "app/20x20x1-furnace-filters/page.tsx",
  "app/20x20x4-furnace-filters/page.tsx",
  "app/20x25x4-furnace-filters/page.tsx",
  "app/merv-11-vs-13-1-inch/page.tsx",
  "app/16x25x1-furnace-filters/page.tsx",
];
const quickPickSource = readFileSync("components/amazon-price-quick-pick.tsx", "utf8");
assert.match(quickPickSource, /amazonSearchUrl\(/);
assert.match(quickPickSource, /amazonLinkAttrs/);
assert.match(quickPickSource, /Check today&apos;s Amazon price/);
assert.match(quickPickSource, /As an Amazon Associate I earn from qualifying purchases/);
assert.doesNotMatch(quickPickSource, /B0[A-Z0-9]{8}|\$\d/);
for (const file of quickPickPages) {
  const source = readFileSync(file, "utf8");
  const heroAt = source.indexOf("<GuideHero");
  const pickAt = source.indexOf("<AmazonPriceQuickPick");
  assert.ok(heroAt >= 0 && pickAt > heroAt, `${file}: quick-pick must follow GuideHero`);
  assert.equal(source.split("<AmazonPriceQuickPick").length - 1, 1, `${file}: one quick-pick block`);
}
for (const href of guides.map((item) => item.href)) {
  const file = `app${href}/page.tsx`;
  if (!existsSync(file) || quickPickPages.includes(file)) continue;
  assert.doesNotMatch(
    readFileSync(file, "utf8"),
    /AmazonPriceQuickPick/,
    `${file}: price CTA is limited to the five high-impression pages`,
  );
}
assert.doesNotMatch(
  readFileSync("app/page.tsx", "utf8"),
  /AmazonPriceQuickPick/,
  "homepage must not gain the price CTA",
);
const homeSource = readFileSync("app/page.tsx", "utf8");
assert.match(homeSource, /amazonSearchUrl\(/);
assert.match(homeSource, /amazonLinkAttrs/);
assert.match(homeSource, /As an Amazon Associate I earn from qualifying purchases/);
assert.match(homeSource, /<h1 className="ff-display">Find your replacement filter<\/h1>/);
assert.match(homeSource, /<DecisionTree \/>/);
assert.match(homeSource, /illustration\.js/);
assert.match(homeSource, /pleated-pair\.webp/);
const homeBuyQueries = [
  ["ff-home-16x25x1", "16x25x1 merv 11 furnace filter multi pack", "16×25×1 MERV 11"],
  ["ff-home-20x25x1", "20x25x1 merv 11 furnace filter multi pack", "20×25×1 MERV 11"],
  ["ff-home-16x25x4", "16x25x4 merv 13 furnace filter multi pack", "16×25×4 MERV 13"],
  ["ff-home-aprilaire", "AprilAire UK213 TriPure MERV 13 filter upgrade rails", "AprilAire UK213"],
  ["ff-home-levoit", "Levoit Core 300-P / Core 300S-P Original filter, two-pack", "Levoit Core 300"],
  ["ff-home-everydrop", "everydrop by Whirlpool refrigerator water filter 4 EDR4RXD1 1 pack", "everydrop Filter 4"],
];
for (const [subtag, keywords, label] of homeBuyQueries) {
  assert.match(homeSource, new RegExp(subtag));
  assert.match(homeSource, new RegExp(keywords.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(homeSource, new RegExp(label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
}
assert.ok(
  airCabinets.some((item) => item.search === "AprilAire UK213 TriPure MERV 13 filter upgrade rails"),
  "AprilAire homepage query must match /aprilaire-filter-lookup",
);
assert.ok(
  purifiers.some((item) => item.search === "Levoit Core 300-P / Core 300S-P Original filter, two-pack"),
  "Levoit homepage query must match /levoit-replacement-filters",
);
assert.ok(
  everydrop.parts.some(
    (part) => part.search === "everydrop by Whirlpool refrigerator water filter 4 EDR4RXD1 1 pack",
  ),
  "everydrop homepage query must match /everydrop-refrigerator-water-filters",
);
assert.match(
  readFileSync("app/16x25x1-furnace-filters/page.tsx", "utf8"),
  /sizeMultiPackPicks\("16x25x1", 11\)/,
);
assert.match(
  readFileSync("app/merv-11-vs-13-1-inch/page.tsx", "utf8"),
  /20x25x1 merv 11 furnace filter multi pack/,
);
assert.match(
  readFileSync("components/amazon-price-quick-pick.tsx", "utf8"),
  /\$\{face\} merv \$\{merv\} furnace filter multi pack/,
);

console.log(`PASS: ${cases} selector cases and cabinet-sizing regression assertions`);

const TITLE_MIN = 30;
const TITLE_MAX = 65;
const DESCRIPTION_MIN = 70;
const DESCRIPTION_MAX = 160;

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)));
}

function htmlFiles(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) found.push(...htmlFiles(path));
    else if (entry.name.endsWith(".html")) found.push(path);
  }
  return found;
}

function exportRoute(file) {
  const rel = relative("out", file).replaceAll("\\", "/");
  if (rel === "index.html") return "/";
  return `/${rel.replace(/\.html$/, "")}`;
}

function renderedMeta(html) {
  const title = html.match(/<title>([^<]*)<\/title>/);
  const description = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/);
  return {
    title: title ? decodeHtml(title[1]) : null,
    description: description ? decodeHtml(description[1]) : null,
  };
}

if (process.env.SMOKE_BASE_URL) {
  assert.ok(existsSync("out"), "rendered title check needs the static export in out/");
}
if (existsSync("out")) {
  const pages = htmlFiles("out");
  assert.ok(pages.length > 0, "static export must include HTML pages");
  for (const file of pages) {
    const route = exportRoute(file);
    const { title, description } = renderedMeta(readFileSync(file, "utf8"));
    assert.ok(title, `${route}: rendered title missing`);
    assert.ok(
      title.length >= TITLE_MIN && title.length <= TITLE_MAX,
      `${route}: rendered title length ${title.length} (${JSON.stringify(title)})`,
    );
    assert.ok(description, `${route}: rendered meta description missing`);
    assert.ok(
      description.length >= DESCRIPTION_MIN && description.length <= DESCRIPTION_MAX,
      `${route}: rendered meta description length ${description.length} (${JSON.stringify(description)})`,
    );
  }
  console.log(`PASS: ${pages.length} exported pages have titles ${TITLE_MIN}-${TITLE_MAX} and descriptions ${DESCRIPTION_MIN}-${DESCRIPTION_MAX}`);
}

// CI supplies only a loopback Next server. No retailer or production URL is fetched.
if (process.env.SMOKE_BASE_URL) {
  const base = new URL(process.env.SMOKE_BASE_URL);
  assert.equal(base.hostname, "127.0.0.1", "HTTP smoke must remain local");
  async function readRoute(path) {
    const response = await fetch(new URL(path, base), {
      signal: AbortSignal.timeout(10000),
      redirect: "error",
    });
    assert.equal(response.status, 200, `${path} must return HTTP 200`);
    return response.text();
  }
  const sitemap = await readRoute("/sitemap.xml");
  const lastmodByLoc = new Map();
  for (const block of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block[1].match(/<loc>([^<]+)<\/loc>/)?.[1];
    const mod = block[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    assert.ok(loc && mod, "sitemap url is missing loc or lastmod");
    lastmodByLoc.set(loc, mod);
  }
  assert.equal(lastmodByLoc.size, 34, `sitemap url count ${lastmodByLoc.size}`);
  assert.ok(new Set(lastmodByLoc.values()).size > 1, "every sitemap lastmod is the same constant");
  const expectedLastmod = {
    "https://filterfitguide.com": "2026-12-13",
    "https://filterfitguide.com/change-furnace-filter-before-the-holidays": "2026-12-06",
    "https://filterfitguide.com/17.25x23.25x4-furnace-filters": "2026-12-12",
    "https://filterfitguide.com/11.25x11.25x4-furnace-filters": "2026-12-12",
    "https://filterfitguide.com/11.5x11.5x1-furnace-filters": "2026-12-12",
    "https://filterfitguide.com/13.25x13.25x4-furnace-filters": "2026-12-12",
    "https://filterfitguide.com/8x20x4-furnace-filters": "2026-12-12",
  };
  for (const [loc, day] of Object.entries(expectedLastmod)) {
    const actual = lastmodByLoc.get(loc);
    assert.ok(actual?.startsWith(day), `${loc} lastmod ${actual} does not start with ${day}`);
  }
  assert.equal(sitemap.includes("2026-09-26"), false, "sitemap still stamps 2026-09-26");

  async function assertSizeSmoke(path, faceKey) {
    const html = await readRoute(path);
    const canonical = `https://filterfitguide.com${path}`;
    assert.ok(html.includes(`href="${canonical}"`), `${path}: canonical URL missing`);
    assert.ok(sitemap.includes(`<loc>${canonical}</loc>`), `${path}: missing from sitemap`);
    assert.match(html.replace(/\s+/g, " "), /As an Amazon Associate I earn from qualifying purchases/);
    assert.ok(html.includes("Compare two actual sizes"), path);
    assert.ok(html.indexOf("As an Amazon Associate") < html.indexOf("https://www.amazon.com/s?"), path);
    const links = Array.from(html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g),
      (match) => new URL(match[1].replaceAll("&amp;", "&"), base));
    const searches = links.filter((url) =>
      ["amazon.com", "www.amazon.com"].includes(url.hostname) &&
      url.pathname === "/s" && url.searchParams.get("k")?.startsWith(`${faceKey} `));
    const quickPickFaces = new Set(["16x25x1", "20x20x1", "20x20x4", "20x25x4"]);
    const expectedSearches = quickPickFaces.has(faceKey) ? 6 : 3;
    assert.equal(
      searches.length,
      expectedSearches,
      `${path}: expected exactly ${expectedSearches} size-specific Amazon searches`,
    );
    for (const merv of [8, 11, 13]) {
      assert.ok(searches.some((url) =>
        url.searchParams.get("k") === `${faceKey} merv ${merv} furnace filter` &&
        url.searchParams.get("tag") === "laqaer-20"), `${path}: MERV ${merv} affiliate search missing`);
      if (quickPickFaces.has(faceKey)) {
        assert.ok(searches.some((url) =>
          url.searchParams.get("k") === `${faceKey} merv ${merv} furnace filter multi pack` &&
          url.searchParams.get("tag") === "laqaer-20" &&
          url.searchParams.get("ascsubtag") === `quickpick-${faceKey}-merv${merv}`),
        `${path}: MERV ${merv} multi-pack quick-pick missing`);
      }
    }
    const hasPriceCta =
      html.includes("Check today's Amazon price") ||
      html.includes("Check today&#x27;s Amazon price");
    if (quickPickFaces.has(faceKey)) {
      assert.ok(hasPriceCta, `${path}: price CTA missing`);
    } else {
      assert.equal(hasPriceCta, false, `${path}: unexpected price CTA`);
    }
  }

  const home = await readRoute("/");
  assert.match(home.replace(/\s+/g, " "), /As an Amazon Associate I earn from qualifying purchases/);
  assert.ok(
    home.indexOf("As an Amazon Associate") < home.indexOf("https://www.amazon.com/s?"),
    "/: disclosure must precede the first Amazon search",
  );
  const homeLinks = Array.from(home.matchAll(/<a\b([^>]*?)href="([^"]+)"([^>]*)>/g), (match) => ({
    attrs: `${match[1]} ${match[3]}`,
    url: new URL(match[2].replaceAll("&amp;", "&"), base),
  })).filter(({ url }) => ["amazon.com", "www.amazon.com"].includes(url.hostname) && url.pathname === "/s");
  for (const [subtag, keywords, label] of homeBuyQueries) {
    const found = homeLinks.find(({ url }) => url.searchParams.get("ascsubtag") === subtag);
    assert.ok(found, `/: missing homepage buy link ${subtag}`);
    assert.equal(found.url.searchParams.get("k"), keywords, `/: ${subtag} query`);
    assert.equal(found.url.searchParams.get("tag"), "laqaer-20", `/: ${subtag} tag`);
    assert.match(found.attrs, /rel="nofollow sponsored noopener"/, `/: ${subtag} rel`);
    assert.match(found.attrs, /target="_blank"/, `/: ${subtag} target`);
    const accessibleName = found.attrs.match(/aria-label="([^"]+)"/)?.[1] ?? "";
    assert.ok(
      accessibleName.includes(label),
      `/: ${subtag} accessible name must include visible label ${label}`,
    );
  }
  assert.equal(
    homeLinks.filter(({ url }) => url.searchParams.get("ascsubtag")?.startsWith("ff-home-")).length,
    homeBuyQueries.length,
    "/: expected exactly six ff-home Amazon searches",
  );
  for (const [path, count, sample] of [
    [ridgid.path, 13, "VF3501"],
    [everydrop.path, 14, "EDR6V2P"],
    [miele.path, 14, "12901920"],
    ["/aprilaire-filter-lookup", 10, "UK213"],
    ["/levoit-replacement-filters", 12, "LV-H132"],
  ]) {
    const page = await readRoute(path);
    assert.ok(home.includes(`href="${path}"`) && lastmodByLoc.has("https://filterfitguide.com" + path));
    assert.equal([...page.matchAll(/<a [^>]*href="https:\/\/www\.amazon\.com\/s\?/g)].length, count);
    assert.ok(page.includes(sample) && page.includes('ItemList'));
  }
  const chart = await readRoute("/furnace-filter-size-depth-chart");
  assert.match(chart, /<details[^>]*class="ff-check"[^>]*open/);
  for (const { nominal } of sizeChart) {
    const face = nominal.replaceAll("×", "x");
    const path = `/${face}-furnace-filters`;
    for (const page of [home, chart]) assert.ok(page.includes(`href="${path}"`), path);
    await assertSizeSmoke(path, face);
  }
  console.log("PASS: local HTTP, canonical, sitemap, disclosure, and three affiliate searches");
}

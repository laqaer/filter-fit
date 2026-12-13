export type Part = {
  code: string;
  name: string;
  detail: string;
  group: string;
  fits: string[];
  source: string;
  search: string;
  relatedCode?: string;
};

export type Choice = {
  label: string;
  note?: string;
  source?: string;
};

export type HouseholdGuide = {
  path: string;
  title: string;
  description: string;
  lead: string;
  illustration: "tank" | "water" | "bag";
  label: string;
  groupLabel: string;
  example: string;
  hint: string;
  choices: Choice[];
  parts: Part[];
};

export function findParts(parts: Part[], model: string, group: string, input: string): Part[] {
  const code = input.toUpperCase().replace(/[\s-]/g, "");
  if (input.trim() && !code) return [];
  return parts.filter(part =>
    (!model || part.fits.includes(model)) &&
    (!group || part.group === group) &&
    (!code || part.code.includes(code) || part.relatedCode?.includes(code)));
}

const small = "3–4.5 gal";
const medium = "5–10 gal, except HD0600";
const large = "12–16 gal";
const wetDryModels: Choice[] = [
  { label: "WD4070", note: "4 gallons. The small filter family takes a size C dust bag.",
    source: "https://www.ridgid.com/us/en/4-gallon-portable-wet-dry-vac" },
  { label: "HD0600", note: "6 gallons. Despite the tank size, the HD0600 takes a size C bag, not size B.",
    source: "https://www.ridgid.com/us/en/6-gallon-nxt-wet-dry-vac" },
  { label: "WD0670", note: "6 gallons. This older model takes a size B bag. Its parts list names VF6000, not VF8000.",
    source: "https://www.ridgid.com/us/en/6-gallon-wet-dry-vac" },
  { label: "HD0900", note: "9 gallons. RIDGID lists a size B bag for this model.",
    source: "https://www.ridgid.com/us/en/9-gallon-nxt-wet-dry-vac" },
  ...[small, medium, "11 gal", large].map(label => ({ label,
    note: "Tank size only narrows the list. Check your exact model in the manual. The bag ranges here skip 11 gallons.",
    source: "https://store.ridgid.com/us/en/vacuum-filters" })),
];

function ridgidPart(code: string, name: string, group: string, fits: string[], detail: string, suffix = ""): Part {
  return {
    code, name, group, fits, detail,
    source: "https://store.ridgid.com/us/en/" + code.toLowerCase() + suffix,
    search: "RIDGID " + code + " " + name,
  };
}

const cartridges = [
  ["General debris", "VF3400", "VF4000"],
  ["Fine dust", "VF3500", "VF5000"],
  ["HEPA material", "VF3600", "VF6000"],
  ["HEPA", "VF3800", "VF8000"],
  ["Wet", "VF3700", "VF7000"],
].flatMap(([kind, compact, full]) => [
  ridgidPart(compact, kind + " filter", kind + " filter", ["WD4070", small], "3–4.5 gal · Includes WD4070"),
  ridgidPart(full, kind + " filter", kind + " filter",
    ["HD0600", "HD0900", ...(full === "VF8000" ? [] : ["WD0670"]), medium, "11 gal", large],
    full === "VF8000" ? "5–16 gal · Not listed for WD0670" : "5–16 gal · Includes HD0600 and WD0670",
    full === "VF8000" ? "" : "-filter"),
]);

export const ridgid: HouseholdGuide = {
  path: "/ridgid-vacuum-filters-and-bags",
  title: "RIDGID wet/dry vac filters and bags by model",
  description: "Find RIDGID wet/dry vac filters and bags by model or VF code. Compare the HD0600 and WD0670 six-gallon bags and check filter types.",
  lead: "Two six-gallon vacs take different bags. Start with the model on the vac, or look up the VF number on your old part.",
  illustration: "tank", label: "Vac model or tank size", groupLabel: "Part type", example: "VF3501",
  hint: "Use the model when you can. A gallon range alone does not confirm a fit.",
  choices: wetDryModels,
  parts: [
    ridgidPart("VF3501", "Size C dust bag", "Dry dust bag", ["WD4070", "HD0600", small],
      "3–4.5 gal and the 6 gal HD0600", "-dust-bag"),
    ridgidPart("VF3503", "Size B dust bag", "Dry dust bag", ["WD0670", "HD0900", medium],
      "5–10 gal · Includes WD0670 and HD0900, not HD0600", "-dust-bag"),
    ridgidPart("VF3502", "Size A dust bag", "Dry dust bag", [large],
      "12–16 gal · Check the full model before ordering", "-dust-bag"),
    ...cartridges,
  ],
};

const waterFamilies = [
  ["1", "Purple", "EDR1RXD1", "EDR1RXV2P"],
  ["2", "Orange", "EDR2RXD1", "EDR2RXV2P"],
  ["3", "Aqua", "EDR3RXD1", "EDR3RXV2P"],
  ["4", "Green", "EDR4RXD1", "EDR4RXV2P"],
  ["5", "Pink", "EDR5RXD1", "EDR5RXV2P"],
  ["6", "Navy", "EDR6D1", "EDR6V2P"],
  ["A", "Blue", "EDRARXD1", "EDRARXV2P"],
];

export const everydrop: HouseholdGuide = {
  path: "/everydrop-refrigerator-water-filters",
  title: "Everydrop refrigerator water filter lookup",
  description: "Enter your everydrop cartridge code to compare one and two packs for filters 1–6 and A. Check the matching Whirlpool part numbers before ordering.",
  lead: "A two-pack can have a different code from the cartridge inside it. Enter either number to see both pack sizes for the same filter.",
  illustration: "water", label: "Filter on the box", groupLabel: "Pack size", example: "EDR4RXD1",
  hint: "Use a cartridge or pack code here, not the refrigerator serial number. Check the fridge model with everydrop before buying.",
  choices: waterFamilies.map(([number, color]) => ({ label: "Filter " + number + " · " + color })),
  parts: waterFamilies.flatMap(([number, color, single, pair]) => [single, pair].map((code, i) => {
    const group = i ? "Two-pack" : "Single";
    const name = "Filter " + number + " · " + group;
    return {
      code, name, group, fits: ["Filter " + number + " · " + color],
      relatedCode: i ? single : pair,
      detail: color + (i ? " · Two " + single + " cartridges" : " · One cartridge"),
      source: "https://www.whirlpool.com/accessories/kitchen-accessories/refrigerator/p." + code + ".html",
      search: "everydrop by Whirlpool refrigerator water filter " + number + " " + code + (i ? " 2 pack" : " 1 pack"),
    };
  })),
};

const gn = ["Classic C1", "Complete C2", "Complete C3"];
const fjm = ["Complete C1", "Compact C1", "Compact C2"];
const tu = ["Guard L1", "Guard S1"];
const co = ["Guard M1"];

function kit(path: string, name: string, fits: string[], contents: string): Part {
  const code = path.split("/")[0];
  return {
    code, name, fits, group: name.split(" ")[0],
    source: "https://www.mieleusa.com/product/" + path,
    detail: contents + " · " + fits.join(", "),
    search: "Miele " + code + " " + name + " HyClean Air vacuum bags",
  };
}

export const miele: HouseholdGuide = {
  path: "/miele-vacuum-bags-and-filters",
  title: "Miele vacuum bags and filter kits by model",
  description: "Compare Miele GN, FJM, TU and CO bags by vacuum model. See the bag count and included filters before buying an XL or HEPA pack.",
  lead: "Classic C1 and Compact C1 use different bags. Choose the full model name to compare the bag counts and filters in each pack.",
  illustration: "bag", label: "Vacuum model", groupLabel: "Bag family", example: "12618920",
  hint: "Check the box contents before adding an extra filter. Not every kit fits every vacuum in its bag family.",
  choices: [...gn, ...fjm, ...tu, ...co].sort().map(label => ({ label })),
  parts: [
    kit("12618920/4-vacuum-bags-gn-hyclean-air", "GN", gn, "4 bags, 1 motor filter and 1 exhaust filter"),
    kit("12901900/8-vacuum-bags-at-a-special-price-gn-xl-hyclean-air", "GN XL", gn, "8 bags, 2 motor filters and 2 exhaust filters"),
    kit("12909780/8-vacuum-bags-and-a-hepa-filter-at-a-special-price-gn-allergy-xl-hyclean-air", "GN Allergy XL", gn.slice(1), "8 bags and a HEPA filter"),
    kit("12911280/16-vacuum-bags-and-a-hepa-filter-at-a-special-price-gn-performance-pack-hyclean-air", "GN Performance Pack", gn.slice(1), "16 bags and a HEPA filter"),
    kit("12901920/8-vacuum-bags-at-a-special-price-fjm-xl-hyclean-air", "FJM XL", fjm, "8 bags, 2 motor filters and 2 exhaust filters"),
    kit("12911290/16-vacuum-bags-and-a-hepa-filter-at-a-special-price-fjm-performance-pack-hyclean-air", "FJM Performance Pack", fjm.slice(1), "16 bags and a HEPA filter"),
    kit("12774420/4-vacuum-bags-tu-hyclean-air", "TU", tu, "4 bags and 1 AirClean exhaust filter"),
    kit("12909620/8-vacuum-bags-at-a-special-price-tu-xl-hyclean-air", "TU XL", tu, "8 bags and 2 AirClean exhaust filters"),
    kit("12909770/8-vacuum-bags-and-a-hepa-filter-at-a-special-price-tu-allergy-xl-hyclean-air", "TU Allergy XL", tu, "8 bags and a HEPA filter"),
    kit("12909910/16-vacuum-bags-and-a-hepa-filter-at-a-special-price-tu-performance-pack-hyclean-air", "TU Performance Pack", tu, "16 bags and a HEPA filter"),
    kit("12774460/4-vacuum-bags-co-hyclean-air", "CO", co, "4 bags and 1 AirClean exhaust filter"),
    kit("12909630/8-vacuum-bags-at-a-special-price-co-xl-hyclean-air", "CO XL", co, "8 bags and 2 AirClean exhaust filters"),
    kit("12909760/8-vacuum-bags-and-a-hepa-filter-at-a-special-price-co-allergy-xl-hyclean-air", "CO Allergy XL", co, "8 bags and a HEPA filter"),
    kit("12909920/16-vacuum-bags-and-a-hepa-filter-at-a-special-price-co-performance-pack-hyclean-air", "CO Performance Pack", co, "16 bags and a HEPA filter"),
  ],
};

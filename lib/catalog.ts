export type Replacement = {
  id: string;
  model: string;
  option: string;
  note: string;
  search: string;
};

export const airCabinets = [
  ["1110", "110", "UK111", "113", "UK113"],
  ["1210 / 1620", "210", "UK211", "213", "UK213"],
  ["1310", "310", "UK311", "313", "UK313"],
  ["1410 / 1610", "410", "UK411", "413", "UK413"],
  ["1510", "510", "UK511", "513", "UK513"],
].flatMap(([cabinet, low, kit11, high, kit13]) =>
  [[low, kit11, 11], [high, kit13, 13]].map(([prior, kit, rating]): Replacement => ({
    id: String(kit).toLowerCase(),
    model: `Cabinet ${cabinet}`,
    option: `${prior} → ${kit}`,
    note: `MERV ${rating} · Filter and upgrade rails`,
    search: `AprilAire ${kit} TriPure MERV ${rating} filter upgrade rails`,
  })),
);

export const purifiers = [
  ["Core Mini-P", "Replacement filter", "The Mini is a separate model from the Core 200S-P."],
  ["Core 200S-P", "3-stage filter", "Look for 200S on the label. The Core 300 is a different series."],
  ["Core 300-P / Core 300S-P", "Original filter, two-pack", "Levoit lists this two-pack for both models. Check the pack count."],
  ["Core 300-P", "Pet Allergy filter", "Match the 300-P cartridge, not the larger 400S-P pet filter."],
  ["Core 300-P", "Smoke Remover filter", "Look for the 4-stage version if that is the cartridge you are replacing."],
  ["Core 400S-P", "3-stage filter", "The standard 400S-P option. Compare with the cartridge label."],
  ["Core 400S-P", "Pet Allergy Carbon filter", "Check the variant as well as the 400S-P model."],
  ["Core 600S-P", "Original filter", "Core 600S-P and EverestAir-P have different listings."],
  ["Vital 100", "Replacement filter", "Check the suffix. Vital 100 and 100S-P have separate listings."],
  ["Vital 100S-P", "Pet Allergy Carbon filter", "Look for the S in 100S-P before you order."],
  ["Vital 200S-P", "Pet Allergy Carbon filter", "Match Vital, not Core, even if both say 200S."],
  ["LV-H132", "Replacement filter", "Check the final digit. LV-H133 is a separate tower model."],
].map(([model, option, note]): Replacement => ({
  id: (model + "-" + option).toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  model, option, note, search: `Levoit ${model} ${option}`,
}));

const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

export function matchingParts(items: Replacement[], term: string) {
  if (!term.trim()) return items;
  const query = normalize(term);
  if (!query) return [];
  const brand = query.match(/^(levoit|aprilaire)/)?.[0];
  const candidates = brand ? items.filter(item => normalize(item.search).startsWith(brand)) : items;
  const key = brand ? query.slice(brand.length) : query;
  if (!key) return candidates;
  const original = candidates.filter(item => item.option.startsWith(key + " →"));
  if (original.length) return original;
  return candidates.filter(item => [item.model, item.option, item.search]
    .some(field => normalize(field).includes(key)));
}

const fractions: Record<string, string> = {
  "⅛": "1/8", "¼": "1/4", "⅜": "3/8", "½": "1/2",
  "⅝": "5/8", "¾": "3/4", "⅞": "7/8",
};

function inches(raw: string) {
  const value = raw.replace(/[⅛¼⅜½⅝¾⅞]/g, (c) => " " + fractions[c])
    .replace(/(?:in\.?|["″])\s*$/i, "").trim();
  if (/^(?:\d+|\d*\.\d+)$/.test(value)) return Number(value);
  const parts = value.match(/^(?:(\d+)[\s-]+)?(\d+)\/(\d+)$/);
  if (!parts) return NaN;
  const [, whole, top, bottom] = parts;
  if (Number(top) >= Number(bottom)) return NaN;
  return Number(whole ?? 0) + Number(top) / Number(bottom);
}

export function dimensions(input: string): number[] | null {
  const values = input.split(/[x×]/i).map(inches);
  return values.length === 3 && values.every(n => Number.isFinite(n) && n > 0) ? values : null;
}

export function compareDimensions(current: number[], listing: number[]) {
  const labels = ["width", "height", "depth"];
  return labels.filter((_, i) => current[i] !== listing[i]);
}

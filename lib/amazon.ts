export const AMAZON_ASSOCIATE_TAG = "laqaer-20";

export const amazonLinkAttrs = {
  rel: "nofollow sponsored noopener",
  target: "_blank",
} as const;

/**
 * Amazon search URL with the Associates tag. Keywords are URL-encoded; no ASINs.
 * Placement labels are static, never per visitor. Do not assume reporting support.
 */
export function amazonSearchUrl(keywords: string, subtag?: string): string {
  const query = new URLSearchParams({
    k: keywords,
    tag: AMAZON_ASSOCIATE_TAG,
  });
  if (subtag) query.set("ascsubtag", subtag);
  return `https://www.amazon.com/s?${query.toString()}`;
}

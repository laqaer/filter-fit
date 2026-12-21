import { amazonLinkAttrs, amazonSearchUrl } from "@/lib/amazon";

export type AmazonPriceQuickPickItem = {
  pack: string;
  keywords: string;
  subtag: string;
  usual?: boolean;
};

const mervLevels = [8, 11, 13] as const;

export function sizeMultiPackPicks(
  face: string,
  usualMerv: 11 | 13,
): AmazonPriceQuickPickItem[] {
  const faceLabel = face.replaceAll("x", "×");
  return mervLevels.map((merv) => ({
    pack: `${faceLabel} MERV ${merv} multi-pack`,
    keywords: `${face} merv ${merv} furnace filter multi pack`,
    subtag: `quickpick-${face}-merv${merv}`,
    usual: merv === usualMerv,
  }));
}

export function AmazonPriceQuickPick({
  items,
}: {
  items: readonly AmazonPriceQuickPickItem[];
}) {
  return (
    <section className="ff-shop mt-8" aria-labelledby="amazon-price-quick-pick">
      <h2 id="amazon-price-quick-pick" className="font-serif text-2xl text-ink">
        Check today&apos;s Amazon price
      </h2>
      <p className="mt-2 text-sm text-ink-soft">
        Multi-pack searches, not tested picks. As an Amazon Associate I earn from qualifying purchases.
      </p>
      <ul className="ff-searches">
        {items.map((item) => (
          <li key={item.subtag} style={{ flex: "1 1 12rem", minWidth: 0 }}>
            <p className="text-sm text-ink">{item.pack}</p>
            <a
              className="ff-buy"
              aria-label={`Check today's Amazon price for ${item.pack}`}
              href={amazonSearchUrl(item.keywords, item.subtag)}
              {...amazonLinkAttrs}
            >
              Check today&apos;s Amazon price
            </a>
            {item.usual ? <p className="ff-kicker">Usual residential pick</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

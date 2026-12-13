import { SizeCheck } from "@/components/size-check";
import { amazonLinkAttrs, amazonSearchUrl } from "@/lib/amazon";

const mervLevels = [8, 11, 13] as const;

type AmazonShopExamplesProps = {
  /** Nominal face + depth, ASCII, e.g. 16x25x1 */
  face: string;
};

export function AmazonShopExamples({ face }: AmazonShopExamplesProps) {
  const faceLabel = face.replaceAll("x", "×");

  return (
    <section className="ff-shop ff-replacement mt-8" id="replacement">
      <h2 className="font-serif text-2xl text-ink">Replacing a {faceLabel} filter?</h2>
      <p className="mt-2 text-ink-soft">
        Check the actual dimensions and part number on your old filter.
        For a like-for-like replacement, choose the same MERV rating.
      </p>
      <SizeCheck />
      <p className="mt-4 text-sm text-ink-soft">
        Amazon searches, not tested picks. As an Amazon Associate I earn from qualifying purchases.
      </p>
      <ul className="ff-searches">
        {mervLevels.map((merv) => (
          <li key={merv}>
            <a
              className="ff-buy"
              aria-label={`Search Amazon for ${faceLabel} MERV ${merv} furnace filters`}
              href={amazonSearchUrl(
                `${face} merv ${merv} furnace filter`,
                `ff-${face}-merv${merv}`,
              )}
              {...amazonLinkAttrs}
            >
              MERV {merv} <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink-soft">Check the selected size on Amazon. Other sizes can appear in the results.</p>
    </section>
  );
}

export type AmazonGuideExample = {
  label: string;
  keywords: string;
  subtag: string;
};

type AmazonGuideExamplesProps = {
  /** One sentence after the Associates disclosure. Searches only — no ASINs. */
  note: string;
  examples: readonly AmazonGuideExample[];
};

export function AmazonGuideExamples({ note, examples }: AmazonGuideExamplesProps) {
  return (
    <section className="ff-shop mt-10">
      <h2 className="font-serif text-2xl text-ink">Shop examples on Amazon</h2>
      <p className="mt-2 text-sm leading-6 text-ink-soft">
        Affiliate links. As an Amazon Associate I earn from qualifying purchases, at no extra
        cost to you. {note}
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6">
        {examples.map((example) => (
          <li key={example.subtag}>
            <a
              className="text-air underline underline-offset-3"
              href={amazonSearchUrl(example.keywords, example.subtag)}
              {...amazonLinkAttrs}
            >
              {example.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

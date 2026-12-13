import type { ReactNode } from "react";
import Link from "next/link";
import { PartFinder } from "./part-finder";
import { JsonLd } from "./json-ld";
import { site } from "@/lib/site";
import type { Replacement } from "@/lib/catalog";

type Guide = {
  title: string;
  path: string;
  intro: string;
  items: Replacement[];
  example: string;
  children: ReactNode;
};

export function PartGuide({ title, path, intro, items, example, children }: Guide) {
  const url = site.url + path;
  return (
    <article className="ff-wrap ff-catalog">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage", name: title, url,
        mainEntity: { "@type": "ItemList", numberOfItems: items.length,
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem", position: i + 1, name: `${item.model}: ${item.option}`, url: `${url}#${item.id}`,
          })),
        },
      }} />
      <Link className="ff-text-link" href="/">← All filter guides</Link>
      <h1 className="ff-display">{title}</h1>
      <p className="ff-lede">{intro}</p>
      <PartFinder items={items} example={example} />
      <div className="prose-fit mt-10 max-w-3xl">{children}</div>
    </article>
  );
}

import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { HouseholdFinder } from "@/components/household-finder";
import { PartSketch } from "@/components/part-sketch";
import type { HouseholdGuide } from "@/lib/household";
import { openGraphImage, twitterWithImage } from "@/lib/metadata";
import { site } from "@/lib/site";

export function guideMetadata({ path, title, description }: HouseholdGuide): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { ...openGraphImage, title, description, url: path },
    twitter: { ...twitterWithImage, title, description },
  };
}

export function HouseholdPage({ guide, children }: { guide: HouseholdGuide; children: ReactNode }) {
  const url = site.url + guide.path;
  return (
    <article className="ff-wrap ff-house">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "CollectionPage",
        name: guide.title, description: guide.description, url, dateModified: "2026-12-13",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "FilterFit", item: site.url },
            { "@type": "ListItem", position: 2, name: guide.title, item: url },
          ],
        },
        mainEntity: { "@type": "ItemList", numberOfItems: guide.parts.length,
          itemListElement: guide.parts.map((part, i) => ({
            "@type": "ListItem", position: i + 1,
            name: part.name + " · " + part.code, url: url + "#" + part.code,
          })),
        },
      }} />
      <Link href="/#models" className="ff-text-link">← All model guides</Link>
      <header className="ff-house-top">
        <h1 className="ff-display">{guide.title}</h1>
        <PartSketch kind={guide.illustration} />
        <p className="ff-lede">{guide.lead}</p>
      </header>
      <HouseholdFinder guide={guide} />
      <div className="prose-fit mt-10 max-w-3xl">{children}</div>
    </article>
  );
}

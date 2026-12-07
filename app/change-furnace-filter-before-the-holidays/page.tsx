import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { AmazonGuideExamples } from "@/components/amazon-shop-examples";
import { GuideHero } from "@/components/guide-hero";
import { JsonLd } from "@/components/json-ld";
import { RelatedGuides } from "@/components/related-guides";
import { openGraphImage } from "@/lib/metadata";
import { articleJsonLd, faqPageJsonLd, type FaqEntry } from "@/lib/schema";

const path = "/change-furnace-filter-before-the-holidays";
const title = "Change your furnace filter before the holidays";
const description =
  "Change a 1-inch furnace filter the week before holiday guests, or now if heating run-time is high. Hold it to a light and check gray, clogged pleats.";

const faq: readonly FaqEntry[] = [
  {
    question: "When should I change the furnace filter before holiday guests?",
    answer: [
      "Change a 1-inch filter in the week before guests arrive. Change it the same day if supply air is weaker, if you cannot see light through the pad, or if the pleats are gray and clogged. Extra guests and longer heating hours load the pad faster than an empty house.",
    ],
  },
  {
    question: "How do I tell the filter needs changing?",
    answer: [
      "Slide the pad out and hold it up to a light. If light does not come through, or the pleats are gray and clogged, it is due. A bowed frame is due too. A pad that still shows light can wait until the months for that depth are up.",
    ],
  },
  {
    question: "How many months should a 1-inch filter last before the holidays?",
    answer: [
      "With pets or heavy heating, look at about 1 month. A cleaner house with a 1-inch MERV 8 can reach about 3 months. A 1-inch MERV 13 in winter is often closer to 1 month. The ranges by depth and MERV are on ",
      { href: "/how-often-to-change-furnace-filter", label: "How often to change a furnace filter" },
      ".",
    ],
  },
  {
    question: "Do pets or extra guests mean I should change it sooner?",
    answer: [
      "Yes. Pets add hair and dander. Guests add people, cooking, and more hours with the heat on. If the face is gray at 1 month, the interval is 1 month. A printed 90-day claim does not add those days back.",
    ],
  },
  {
    question: "Should I change a 4-inch filter before guests on the same schedule?",
    answer: [
      "Look before guests even on a 4-inch pad. More media means it loads slower, so a clean 4-inch MERV 11 is often fine for 2 to 3 months. A gray face, pets, or long heating run-time still means change it before the house fills up. A square 20×20 cabinet is the ",
      { href: "/20x20x4-furnace-filters", label: "20×20×4 comparison" },
      ".",
    ],
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...openGraphImage, title, description, url: path },
};

export default function ChangeFurnaceFilterBeforeTheHolidaysPage() {
  return (
    <article className="ff-article">
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path,
        })}
      />
      <JsonLd data={faqPageJsonLd(faq)} />
      <GuideHero
        kicker="Before guests"
        title={title}
        dek="Change a 1-inch filter in the week before holiday guests arrive. Change it now if heating run-time is already high. Hold the pad to a light. Change it when you cannot see light, or when the pleats are gray and clogged. Pets, extra guests, and long heating hours move that date up. A 1-inch pad is due by about 1 month with pets or heavy heat, and by about 3 months in a cleaner house. A 4-inch pad is due by about 2 to 3 months, sooner if the face is already gray."
      />

      <div className="prose-fit mt-10">
        <p>
          Furnace filter and HVAC air filter name the same pad in a residential air handler.
        </p>

        <h2>Months since the last change, by depth</h2>
        <p>
          A 1-inch MERV 8 in a cleaner house can reach about 3 months. Pets or a furnace that
          runs for long stretches pull a 1-inch pad to about 1 month. A 1-inch MERV 13 in winter
          is often due by about 1 month.
        </p>
        <p>
          A 4-inch MERV 11 has more media, so a clean one is often fine for about 2 to 3 months.
          Hold it to a light before guests. Gray pleats mean change it even if the months are not
          up. A 2-inch pad sits between those ranges. Do not stretch it to 2 to 3 months just
          because it is thicker than 1 inch.
        </p>
        <p>
          The full interval table is{" "}
          <Link href="/how-often-to-change-furnace-filter">
            How often to change a furnace filter
          </Link>
          .
        </p>

        <h2>Match the size printed on the frame</h2>
        <p>
          Read the nominal size on the old frame before you order the next pack. A square 1-inch
          return is the <Link href="/20x20x1-furnace-filters">20×20×1 comparison</Link>. A square
          20×20 media cabinet is the{" "}
          <Link href="/20x20x4-furnace-filters">20×20×4 comparison</Link>. A 16×25×1 face is the{" "}
          <Link href="/16x25x1-furnace-filters">16×25×1 comparison</Link>. An upflow-closet
          14×25×1 face is the <Link href="/14x25x1-furnace-filters">14×25×1 comparison</Link>. A
          20×25×1 face is the <Link href="/20x25x1-furnace-filters">20×25×1 comparison</Link>.
        </p>

        <h2>Questions</h2>
        {faq.map((item) => (
          <Fragment key={item.question}>
            <h3>{item.question}</h3>
            <p>
              {item.answer.map((part, index) =>
                typeof part === "string" ? (
                  part
                ) : (
                  <Link key={index} href={part.href}>
                    {part.label}
                  </Link>
                ),
              )}
            </p>
          </Fragment>
        ))}
      </div>
      <AmazonGuideExamples
        note="These are Amazon searches for a 1-inch furnace filter, a 4-inch furnace filter, and a 20×25×1 furnace filter, not a ranked list and not products we tested."
        examples={[
          {
            label: "1-inch furnace filters",
            keywords: "1 inch furnace filter",
            subtag: "ff-guide-before-holidays-1in",
          },
          {
            label: "4-inch furnace filters",
            keywords: "4 inch furnace filter",
            subtag: "ff-guide-before-holidays-4in",
          },
          {
            label: "20×25×1 furnace filters",
            keywords: "20x25x1 furnace filter",
            subtag: "ff-guide-before-holidays-20x25x1",
          },
        ]}
      />
      <RelatedGuides except={path} />
    </article>
  );
}

import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { AmazonPriceQuickPick } from "@/components/amazon-price-quick-pick";
import { AmazonGuideExamples } from "@/components/amazon-shop-examples";
import { BestFilterForThis } from "@/components/best-filter-for-this";
import { Callout } from "@/components/callout";
import { GuideHero } from "@/components/guide-hero";
import { JsonLd } from "@/components/json-ld";
import { RelatedGuides } from "@/components/related-guides";
import { mervRows } from "@/lib/filters";
import { openGraphImage } from "@/lib/metadata";
import { articleJsonLd, faqPageJsonLd, type FaqEntry } from "@/lib/schema";

const title = "MERV 11 vs MERV 13 in a 1-inch furnace filter";
const description =
  "Why 1-inch MERV 13 raises pressure drop and short-cycle risk compared with MERV 11, and when a thin MERV 13 is still reasonable.";

const faq: readonly FaqEntry[] = [
  {
    question: "Is 1-inch MERV 13 the same upgrade as MERV 13 in a 4-inch cabinet?",
    answer: [
      "No. A 1-inch filter is a thin pack of media. Raising MERV on that pack is a different change from raising MERV in a 4-inch cabinet. A 4-inch MERV 13 often presents less resistance than a 1-inch MERV 13 at the same face size, because there is more media. If the cabinet can change, read ",
      { href: "/1-inch-vs-4-inch-merv-13", label: "1-inch vs 4-inch MERV 13" },
      " first.",
    ],
  },
  {
    question: "Why does a 1-inch MERV 13 raise pressure drop?",
    answer: [
      "Air has to pass through a short path with limited pleat area, so face velocity is high. Tighter media raises the resistance of that path. A clean 1-inch MERV 13 is usually the highest-resistance common household pad. A dirty 1-inch MERV 11 can exceed a clean 1-inch MERV 13 once the pad loads. This page does not publish a Pascal number for a filter it did not test.",
    ],
  },
  {
    question: "When is 1-inch MERV 11 the better buy?",
    answer: [
      "Choose MERV 11 when the rack is truly 1 inch, the furnace is a single-speed PSC, or the return is already a tight flex run. Pets, drywall dust, and a late change habit also favor MERV 11. If the current MERV 8 already looks used at 30 days, shorten the change interval before you raise MERV.",
    ],
  },
  {
    question: "When can a 1-inch MERV 13 still be reasonable?",
    answer: [
      "It can be reasonable on a variable-speed ECM air handler when return static already has room, the house has a large filter grille or two returns, and the pad is changed on a short interval, often 30 to 45 days in winter. The furnace literature also has to allow high-MERV 1-inch media. The ",
      { href: "/merv-13-safe-for-furnace", label: "MERV 13 safety check" },
      " asks whether the blower can still move air.",
    ],
  },
  {
    question: "How do MERV 8, MERV 11, and MERV 13 differ?",
    answer: [
      "ASHRAE 52.2 sets the minimums below. A filter can test higher. MERV 8 has no minimum on E1 (0.3 to 1.0 μm). It requires at least 20% on E2 (1.0 to 3.0 μm) and at least 70% on E3 (3.0 to 10.0 μm). It is the low-resistance everyday filter in a 1-inch slot. MERV 11 requires at least 20% on E1, at least 65% on E2, and at least 85% on E3. It is the usual 1-inch step when the return is healthy. MERV 13 requires at least 50% on E1, at least 85% on E2, and at least 90% on E3. That rating covers finer household dust. In a 1-inch slot it is the highest common resistance.",
    ],
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/merv-11-vs-13-1-inch" },
  openGraph: { ...openGraphImage, title, description, url: "/merv-11-vs-13-1-inch" },
};

export default function Merv11Vs13Page() {
  return (
    <article className="ff-article">
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/merv-11-vs-13-1-inch",
        })}
      />
      <JsonLd data={faqPageJsonLd(faq)} />
      <GuideHero
        kicker="1-inch slots"
        title="MERV 11 vs 13 when the rack is only an inch deep"
        dek="A 1-inch filter is a thin pack of media. Raising MERV on that pack is not the same upgrade as raising MERV in a 4-inch cabinet."
      />

      <AmazonPriceQuickPick
        items={[
          {
            pack: "16×25×1 MERV 11 multi-pack",
            keywords: "16x25x1 merv 11 furnace filter multi pack",
            subtag: "quickpick-merv11v13-16x25x1-merv11",
            usual: true,
          },
          {
            pack: "20×25×1 MERV 11 multi-pack",
            keywords: "20x25x1 merv 11 furnace filter multi pack",
            subtag: "quickpick-merv11v13-20x25x1-merv11",
            usual: true,
          },
          {
            pack: "16×25×1 MERV 13 multi-pack",
            keywords: "16x25x1 merv 13 furnace filter multi pack",
            subtag: "quickpick-merv11v13-16x25x1-merv13",
          },
        ]}
      />

      <BestFilterForThis
        rows={[
          {
            pick: "1 inch MERV 11 furnace filter",
            spec: "MERV 11 / 1 inch",
            who: "The rack is 1 inch, the blower is a single-speed PSC, or the return is a tight flex run. Pets, drywall dust, and a late change habit also favor this over a 1-inch MERV 13.",
            subtag: "ff-compare-merv-11-vs-13-1-inch-1",
          },
          {
            pick: "1 inch MERV 13 furnace filter",
            spec: "MERV 13 / 1 inch",
            who: "A variable-speed ECM handler has return static to spare, the grille is large or there are two returns, you change it in 30 to 45 winter days, and the furnace literature allows high-MERV 1-inch media.",
            subtag: "ff-compare-merv-11-vs-13-1-inch-2",
          },
          {
            pick: "4 inch MERV 13 furnace filter",
            spec: "MERV 13 / 4 inch",
            who: "The cabinet can change. A 4-inch MERV 13 often has less resistance than a 1-inch MERV 13 at the same face size.",
            subtag: "ff-compare-merv-11-vs-13-1-inch-3",
          },
        ]}
      />

      <div className="prose-fit mt-10">
        <p>
          Homeowners jump from a gray 1-inch MERV 8 to a 1-inch MERV 13 because the box promises
          finer particles. Sometimes that works. Often the furnace answers with weaker supply air,
          a frosting indoor coil, or a heat cycle that slams off on the high-limit switch. The MERV
          number did not become “unsafe.” The slot ran out of media area.
        </p>
        <p>
          If you are shopping the common 16×25 face, start at the{" "}
          <Link href="/16x25x1-furnace-filters">16×25×1 comparison</Link>. The same 1-inch MERV
          argument applies to <Link href="/20x25x1-furnace-filters">20×25×1</Link>,{" "}
          <Link href="/16x20x1-furnace-filters">16×20×1</Link>, and the less-common{" "}
          <Link href="/12x24x1-furnace-filters">12×24×1</Link>,{" "}
          <Link href="/24x24x1-furnace-filters">24×24×1</Link>, and{" "}
          <Link href="/24x30x1-furnace-filters">24×30×1</Link>. If you can change the
          cabinet, read{" "}
          <Link href="/1-inch-vs-4-inch-merv-13">1-inch vs 4-inch MERV 13</Link> first.
        </p>

        <h2>What the two ratings actually claim</h2>
        <p>
          MERV is ASHRAE 52.2. It is a particle-size efficiency scale, not a comfort score and not
          a medical claim. In plain language:
        </p>
        <ul>
          {mervRows
            .filter((row) => row.merv !== 8)
            .map((row) => (
              <li key={row.merv}>
                <strong>MERV {row.merv}.</strong> {row.particles} {row.oneInchCharacter}
              </li>
            ))}
        </ul>
        <p>
          Retail brands muddy this. Filtrete-style boxes often print <strong>MPR</strong> (a 3M
          house scale). MPR 1000 is commonly treated as MERV 11-class; MPR 1500–1900 as MERV 12–13-class.
          Those are shopping classes, not a lab conversion you should tattoo on the furnace.
        </p>

        <h2>Pressure drop is the 1-inch problem</h2>
        <p>
          Air has to pass through the media. A 1-inch pad has a short path and limited pleat area,
          so face velocity is high. Tighter media (higher MERV) raises the resistance of that path.
          Manufacturers publish initial resistance at a stated airflow; we will not invent a Pascal
          number for a SKU we did not test. What is honest:
        </p>
        <ul>
          <li>A clean 1-inch MERV 13 is usually the highest-resistance common household pad.</li>
          <li>A dirty 1-inch MERV 11 can exceed a clean 1-inch MERV 13. Loading matters more than the badge after month two.</li>
          <li>A 4-inch MERV 13 often presents less resistance than a 1-inch MERV 13 at the same face size because there is more media.</li>
        </ul>
        <Callout title="Read the furnace, not the filter aisle" tone="warn">
          Many residential furnaces are designed around roughly 0.5 inch w.c. of external static
          pressure for the whole duct system — filter, coil, and fittings included. A dense 1-inch
          pad can spend a large share of that budget by itself. Check the air-handler or furnace
          manual for the allowed filter type and any published static limit.
        </Callout>

        <h2>Short-cycling and other “the house feels wrong” signs</h2>
        <p>
          Restricted return air cuts CFM. The equipment still tries to deliver the nameplate
          capacity through less air, so temperature rise goes up in heat and coil temperature goes
          down in cooling. That is how you get:
        </p>
        <ul>
          <li>Short heat cycles and a high-limit trip (the furnace thinks the heat exchanger is too hot).</li>
          <li>A sweating or icing evaporator, then a flood of water when it thaws.</li>
          <li>Rooms that never catch up, even though the thermostat is calling.</li>
          <li>A PSC blower that sounds strained, or an ECM that ramps up and uses more wattage to chase the same CFM.</li>
        </ul>
        <p>
          Those signs are not unique to MERV 13. A felted MERV 8 does the same thing. MERV 13 in a
          1-inch slot just gets you there with a cleaner-looking filter.
        </p>

        <h2>When 1-inch MERV 11 is the better buy</h2>
        <ul>
          <li>The rack is truly 1 inch. No media cabinet hiding behind the door.</li>
          <li>The furnace is a single-speed PSC, or the return is already a tight flex run.</li>
          <li>You have pets, drywall dust, or you historically change filters late.</li>
          <li>The current MERV 8 already looks used at 30 days — you need a change habit, not a tighter pad.</li>
        </ul>

        <h2>When 1-inch MERV 13 can be reasonable</h2>
        <ul>
          <li>Variable-speed / ECM air handler, and the installer sized return static with room to spare.</li>
          <li>A large filter grille or two returns, so face velocity is not all piled on one small pad.</li>
          <li>You will change it on a short interval (often 30–45 days in winter), not “when I remember.”</li>
          <li>The OEM literature does not forbid high-MERV 1-inch media.</li>
        </ul>
        <p>
          Even then, a{" "}
          <Link href="/merv-13-safe-for-furnace">MERV 13 safety check</Link> is about airflow, not
          about whether 13 is a “better” number than 11.
        </p>

        <h2>Do not use invented scores</h2>
        <p>
          FilterFit will not rank Filtrete-style, Aerostar-style, and Filterbuy-style 1-inch pads
          with a 9.4. Compare frame rigidity, published MERV or MPR, actual (not nominal) size, and
          the change interval you will keep. That is the whole product table that matters in a
          1-inch slot.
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
        note="These are Amazon searches for a 1-inch MERV 11 and a 1-inch MERV 13 furnace filter, not a ranked list and not products we tested."
        examples={[
          {
            label: "1-inch MERV 11 furnace filters",
            keywords: "1 inch merv 11 furnace filter",
            subtag: "ff-guide-merv11v13-1in-merv11",
          },
          {
            label: "1-inch MERV 13 furnace filters",
            keywords: "1 inch merv 13 furnace filter",
            subtag: "ff-guide-merv11v13-1in-merv13",
          },
        ]}
      />
      <RelatedGuides except="/merv-11-vs-13-1-inch" />
    </article>
  );
}

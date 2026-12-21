import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { AmazonPriceQuickPick, sizeMultiPackPicks } from "@/components/amazon-price-quick-pick";
import { AmazonShopExamples } from "@/components/amazon-shop-examples";
import { Callout } from "@/components/callout";
import { GuideHero } from "@/components/guide-hero";
import { JsonLd } from "@/components/json-ld";
import { RelatedGuides } from "@/components/related-guides";
import { brandClasses, mervRows } from "@/lib/filters";
import { openGraphImage } from "@/lib/metadata";
import { articleJsonLd, faqPageJsonLd, type FaqEntry } from "@/lib/schema";

const title = "20×20×1 furnace filters: actual size and MERV";
const description =
  "Compare actual dimensions for 20x20x1 furnace filters, check your replacement against the old frame and search by MERV 8, 11 or 13.";

const faq: readonly FaqEntry[] = [
  {
    question: "What is the actual size of a nominal 20×20×1 filter?",
    answer: [
      "Usually about 19½ × 19½ × ¾ inches. 20×20×1 is a nominal, not a 20.00 by 20.00 pad. If the cardboard is truly 20.00 by 20.00, it will buckle or refuse the door. Measure the opening, then confirm the actual dimensions on the carton. The ",
      { href: "/furnace-filter-size-depth-chart", label: "size and depth chart" },
      " lists this face as a square return. 20×20 is not 20×25, not 16×20, and not 24×24.",
    ],
  },
  {
    question: "Should a 1-inch 20×20 slot use MERV 11 or MERV 13?",
    answer: [
      "MERV 11 is the usual 1-inch step most houses can take when the return is healthy. MERV 13 is the tightest common 1-inch combo. The square has about the same face area as a 16×25, and less than a 20×25. That is 16×25-class area, not 20×25-class headroom, and not a 4-inch pack. A 20×20×1 return is not a free pass to “just step up to MERV 13.” Raising MERV on this 1-inch slot raises resistance unless you also add depth. A dirty MERV 11 can out-restrict a clean MERV 13.",
    ],
  },
  {
    question: "Can I put a 20×20×4 filter in a 20×20×1 rack?",
    answer: [
      "No. A 20×20×4 will not crush into a 1-inch grille, and a 1-inch pad standing in a 4-inch cabinet wastes the media area you already paid for. 20×20 rotated is still 20×20. If the rack is already 4 inches, use the ",
      { href: "/20x20x4-furnace-filters", label: "20×20×4 comparison" },
      ".",
    ],
  },
  {
    question: "How often should I change a 20×20×1 filter?",
    answer: [
      "Change it by dust and runtime. The square does not give you extra days. On this face, MERV 8 is often 30–90 days, MERV 11 is closer to 30–60 days with pets, and MERV 13 only if you will pull it on a short interval and the equipment still moves design CFM. A printed “90-day” or “six-month” claim is a marketing interval. A black 20×20×1 is a blower restriction no matter what MERV it started as.",
    ],
  },
  {
    question: "Will a 20×25×1 fit a 20×20×1 slot?",
    answer: [
      "No. The five-inch height gap versus 20×25×1 is the usual mix-up. Hardware-store walls stock the rectangle first. A filter that “almost” fits either leaks or collapses. Confirm the square slot. The airflow arrow still points at the equipment, not at the room. A backwards square still fits. It loads faster and can dump dust into the blower.",
    ],
  },
  {
    question: "When should I stop buying a 1-inch 20×20×1 filter?",
    answer: [
      "Stay with 1-inch when the cabinet is 1-inch, MERV 8 or 11 meets the house, the frame stays rigid, and you will change the pad even when the grille needs a chair. Stop when you want MERV 13 as a lifestyle, when the pad is always packed at 30 days, or when the installer already noted high static. The next page is ",
      { href: "/1-inch-vs-4-inch-merv-13", label: "upgrading the cabinet" },
      ", and only if that return can take the depth.",
    ],
  },
  {
    question: "What does MPR 1000 mean on a 20×20×1 filter?",
    answer: [
      "Treat MPR 1000 as the everyday MERV 11-class pad. Higher MPR 1-inch SKUs are the pressure-drop experiment.",
    ],
  },
  {
    question: "Can a ceiling return take a 20×20×4 filter?",
    answer: [
      "Often no. A ceiling grille often cannot take a media cabinet without a remodel. If a technician already installed a deep rack, do not keep stuffing 1-inch pads in it. Use the ",
      { href: "/20x20x4-furnace-filters", label: "20×20×4 comparison" },
      ".",
    ],
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/20x20x1-furnace-filters" },
  openGraph: { ...openGraphImage, title, description, url: "/20x20x1-furnace-filters" },
};

export default function Size20x20Page() {
  return (
    <article className="ff-article">
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/20x20x1-furnace-filters",
          dateModified: "2026-12-12",
        })}
      />
      <JsonLd data={faqPageJsonLd(faq)} />
      <GuideHero
        kicker="20×20 face"
        title="20×20×1 furnace filters: actual size and MERV"
        dek="The label is nominal. Compare the actual width, height and depth before changing brands."
      />

      <AmazonPriceQuickPick items={sizeMultiPackPicks("20x20x1", 11)} />

      <AmazonShopExamples face="20x20x1" />

      <div className="prose-fit mt-10">
        <p>
          <strong>20×20×1</strong> is a nominal. The cardboard you slide into the rack is usually
          about <strong>19½ × 19½ × ¾ inches</strong>. If a “20×20” pad is truly 20.00 by 20.00, it
          will buckle or refuse the door. Measure the opening, then confirm the actual dimensions
          on the carton. The{" "}
          <Link href="/furnace-filter-size-depth-chart">size and depth chart</Link> lists this face
          as a square return — and lists the larger retail faces the same way:{" "}
          <Link href="/16x25x1-furnace-filters">16×25×1</Link>,{" "}
          <Link href="/20x25x1-furnace-filters">20×25×1</Link>, and{" "}
          <Link href="/16x20x1-furnace-filters">16×20×1</Link>.
        </p>
        <Callout title="Arrow toward the furnace">
          A 20×20×1 seats in any 90° rotation, so it is easy to install the wrong way. The airflow
          arrow still points at the equipment, not at the room. A backwards square still “fits.” It
          loads faster and can dump dust into the blower.
        </Callout>

        <h2>Same face as 16×25 — still a 1-inch pack</h2>
        <p>
          A 20×20 opening has about the same face area as a 16×25, and less than a 20×25. That
          square cardboard is not extra media. It is the same thin 1-inch pack, just easier to
          rotate. It is why a 20×20×1 return is not a free pass to “just step up to MERV 13.” It is
          not a 4-inch media cabinet. The{" "}
          <Link href="/furnace-filter-size-depth-chart">size chart</Link> already flags this face
          as commonly 1-inch or 4-inch. Depth still decides how much media you actually have.
        </p>
        <p>
          Treat the square as a rotation trap, not as a reason to ignore MERV. That is the same{" "}
          <Link href="/merv-11-vs-13-1-inch">MERV 11 vs 13 in 1-inch</Link> argument, applied to a
          grille or furnace rack that fits any way you turn it.
        </p>

        <h2>MERV 8 / 11 / 13 on this exact face</h2>
        <p>
          The face area is fixed. Raising MERV on a 1-inch 20×20 therefore raises resistance unless
          you also add depth. ASHRAE 52.2 MERV is a particle-size efficiency scale, not a comfort
          score and not a medical claim. We will not invent a Pascal number for a SKU we did not
          test. Read the data sheet’s initial resistance and the furnace or air-handler manual.
        </p>
      </div>

      <div className="table-scroll mt-6">
        <table>
          <caption className="sr-only">MERV 8, 11, and 13 behavior in a 20x20x1 slot</caption>
          <thead>
            <tr>
              <th scope="col">MERV</th>
              <th scope="col">What it is for</th>
              <th scope="col">In a 20×20×1 slot</th>
              <th scope="col">Change habit</th>
            </tr>
          </thead>
          <tbody>
            {mervRows.map((row) => (
              <tr key={row.merv}>
                <td className="font-semibold text-ink">{row.merv}</td>
                <td>{row.particles}</td>
                <td>{row.oneInchCharacter}</td>
                <td>{row.changeHint}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-fit mt-10">
        <p>
          On this face, MERV 8 is still the low-resistance everyday pad — if you change it. MERV 11
          is the usual 1-inch step most houses can take when the return is healthy. MERV 13 is the
          tightest common 1-inch combo. The square gives you 16×25-class area, not 20×25-class
          headroom, and not a 4-inch pack. A dirty MERV 11 can out-restrict a clean MERV 13.
          Loading writes the real product.
        </p>
        <Callout title="The square hides a backwards pad" tone="warn">
          Because 20×20 fits every rotation, a ceiling or wall return is easy to seat arrow-out.
          If you have to stand on a chair or pull a grille, the interval stretches and the last
          swap gets forgotten. A felted square is still a blower restriction. Pull it on a runtime
          habit, and check the arrow every time.
        </Callout>

        <h2>Do not order the neighbor size</h2>
        <p>
          20×20 is not 20×25, not 16×20, and not{" "}
          <Link href="/24x24x1-furnace-filters">24×24</Link>. A filter that “almost” fits either leaks or
          collapses. The five-inch height gap versus{" "}
          <Link href="/20x25x1-furnace-filters">20×25×1</Link> is the usual mix-up — hardware-store
          walls stock the rectangle first. Confirm the square slot, not the SKU that was on sale.
        </p>
        <p>
          20×20 rotated is still 20×20. Match the door so the pad seats flat and the arrow still
          faces the equipment. A 20×20×4 will not crush into a 1-inch grille; a 1-inch pad standing
          in a 4-inch cabinet wastes the media area you already paid for. If the rack is already 4
          inches, use the <Link href="/20x20x4-furnace-filters">20×20×4 comparison</Link>. See
          also <Link href="/1-inch-vs-4-inch-merv-13">1-inch vs 4-inch MERV 13</Link>.
        </p>

        <h2>Brand classes, not a leaderboard</h2>
        <p>
          FilterFit groups 20×20×1 products the way a careful shopper already thinks — retail
          boxed, value pleated, and cut-to-size — instead of inventing a 9.7. Street prices move.
          Media lots move. A score would be fiction by next week.
        </p>
      </div>

      <div className="table-scroll mt-6">
        <table>
          <caption className="sr-only">Filtrete, Aerostar, and Filterbuy style brand classes</caption>
          <thead>
            <tr>
              <th scope="col">Class</th>
              <th scope="col">Labeling</th>
              <th scope="col">What to inspect</th>
            </tr>
          </thead>
          <tbody>
            {brandClasses.map((brand) => (
              <tr key={brand.id}>
                <td>
                  <div className="font-semibold text-ink">{brand.name}</div>
                  <div className="text-sm text-ink-soft">{brand.styleOf}</div>
                </td>
                <td>{brand.labeling}</td>
                <td>
                  {brand.construction} {brand.changeNotes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-fit mt-10">
        <h3>Retail boxed (Filtrete-style)</h3>
        <p>
          Hardware stores stock 20×20×1, though the wall is usually thicker on 16×25 and 20×25. You
          are often buying an MPR number. Treat MPR 1000 as the everyday MERV 11-class pad and the
          higher MPR 1-inch SKUs as the pressure-drop experiment. The brand class is convenience
          and consistent sizing, not a secret lab score.
        </p>
        <h3>Value pleated (Aerostar-style)</h3>
        <p>
          Usually printed MERV 8 / 11 / 13, sold in multi-packs online. Useful when you want the
          ASHRAE word on the box. Inspect the frame: a floppy 20×20×1 will bow across the square
          and leak around the sides, which defeats the MERV you paid for. Confirm the actual (not
          nominal) dimensions before you buy a six-pack — 19½ × 19½ is not “close enough” to a
          leftover 20×25.
        </p>
        <h3>Direct / cut-to-size (Filterbuy-style)</h3>
        <p>
          The same 20×20 face is also sold deeper online. That is the reason this class exists. The
          door still decides the depth: if it says 20×20×1, do not order a 4-inch pad and crush it.
          A ceiling grille often cannot take a media cabinet without a remodel. If a technician
          already installed a deep rack, do not keep stuffing 1-inch pads in it — use the depth you
          already paid for, and start with the{" "}
          <Link href="/20x20x4-furnace-filters">20×20×4 comparison</Link>.
        </p>

        <h2>Change interval: hours beat the calendar</h2>
        <p>
          20×20 is a residential slide-in that often lives in a ceiling or wall return. More
          runtime loads a 1-inch pad faster, and the square does not give you extra days. Pets,
          renovation dust, and a furnace that never shuts off in winter do the same thing. A
          printed “90-day” or “six-month” claim is a marketing interval, not a measurement of your
          return — and it does not get longer because the grille is awkward to reach.
        </p>
        <p>
          Honest 1-inch habits on this face: MERV 8 often 30–90 days; MERV 11 closer to 30–60
          with pets; MERV 13 only if you will actually pull it on a short interval and the
          equipment still moves design CFM. A black 20×20×1 is a blower restriction no matter
          what MERV it started as.
        </p>

        <h2>When to stay 20×20×1 — and when to stop</h2>
        <p>
          Stay 1-inch if the cabinet is 1-inch, MERV 8 or 11 meets the house, the frame stays
          rigid, and you will change the pad even when the grille needs a chair. Stop staying
          1-inch if you want MERV 13 as a lifestyle, if the current pad is always packed at 30
          days, or if the installer already noted high static. Then the next page is{" "}
          <Link href="/1-inch-vs-4-inch-merv-13">upgrading the cabinet</Link>, not a thicker
          marketing claim on the same thin pad — and only if that return can actually take the
          depth.
        </p>
        <p>
          Still unsure whether 13 is legal for the blower? Use{" "}
          <Link href="/merv-13-safe-for-furnace">Is MERV 13 safe for your furnace?</Link>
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
      <RelatedGuides except="/20x20x1-furnace-filters" />
    </article>
  );
}

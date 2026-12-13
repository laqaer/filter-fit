import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { AmazonShopExamples } from "@/components/amazon-shop-examples";
import { Callout } from "@/components/callout";
import { GuideHero } from "@/components/guide-hero";
import { JsonLd } from "@/components/json-ld";
import { RelatedGuides } from "@/components/related-guides";
import { brandClasses, mervRows } from "@/lib/filters";
import { openGraphImage } from "@/lib/metadata";
import { articleJsonLd, faqPageJsonLd, type FaqEntry } from "@/lib/schema";

const title = "20×25×1 furnace filters: MERV 8 vs 11 vs 13";
const description =
  "Compare 20x25x1 furnace filters at MERV 8, 11, and 13. Filtrete-, Aerostar-, and Filterbuy-style brand classes — no fake review scores.";

const faq: readonly FaqEntry[] = [
  {
    question: "What is the actual size of a nominal 20×25×1 filter?",
    answer: [
      "Usually about 19½ × 24½ × ¾ inches. 20×25×1 is a nominal, not a single set of actual dimensions. If a “20×25” pad is truly 20.00 by 25.00, it will buckle or refuse the door. Measure the opening, then confirm the actual dimensions on the carton. The ",
      { href: "/furnace-filter-size-depth-chart", label: "size and depth chart" },
      " is a starting point. 20×25 is not 20×20, not 20×30, and not 16×25.",
    ],
  },
  {
    question: "Should a 1-inch 20×25 slot use MERV 11 or MERV 13?",
    answer: [
      "MERV 11 is the usual 1-inch step most houses can take when the return is healthy. A 20×25 opening is about a quarter more face than a 16×25, which lowers face velocity a little at the same CFM. That is headroom, not a license to run 1-inch MERV 13 as a lifestyle. MERV 13 is the tightest common 1-inch combo: more plausible here than in a small 16×25 slot, and still the first place a PSC furnace with a long flex return loses CFM. ASHRAE 52.2 MERV 13 requires at least 50% efficiency in the 0.3–1.0 μm band. That is finer household dust, not a HEPA room filter. A dirty MERV 11 can out-restrict a clean MERV 13. The argument is ",
      { href: "/merv-11-vs-13-1-inch", label: "MERV 11 vs 13 in 1-inch" },
      ".",
    ],
  },
  {
    question: "Can I put a 20×25×4 filter in a 20×25×1 rack?",
    answer: [
      "No. A 20×25×4 will not crush into a 1-inch door, and a 1-inch pad standing in a 4-inch cabinet wastes the media you already paid for. If the rack is already 4 inches, use the ",
      { href: "/20x25x4-furnace-filters", label: "20×25×4 comparison" },
      ". Depth versus a thin pad is the ",
      { href: "/1-inch-vs-4-inch-merv-13", label: "1-inch vs 4-inch guide" },
      ".",
    ],
  },
  {
    question: "How often should I change a 20×25×1 filter?",
    answer: [
      "Change it by dust and runtime, not the carton. 20×25 is a standard commercial slide-in as well as a residential one, so more hours load a 1-inch pad faster even with the extra face. On this face, MERV 8 is often 30–90 days, MERV 11 is closer to 30–60 days with pets, and MERV 13 only if you will pull it on a short interval and the equipment still moves design CFM. A printed “90-day” or “six-month” claim is a marketing interval. A black 20×25×1 is a blower restriction no matter what MERV it started as.",
    ],
  },
  {
    question: "Which way does the arrow on a 20×25×1 point?",
    answer: [
      "Toward the equipment, not the room. A backwards filter still fits. It loads faster and can dump dust into the blower. 20×25 and 25×20 are the same cardboard rotated — match the door so the pad seats flat and the arrow still faces the furnace. Cheap frames sag across the long side; once the cardboard cups, air bypasses the media and the MERV on the box is theater.",
    ],
  },
  {
    question: "Will a 20×20×1 filter fit a 20×25×1 slot?",
    answer: [
      "No. 20×25 is not 20×20. A filter that almost fits either leaks or collapses. Use the ",
      { href: "/20x20x1-furnace-filters", label: "20×20×1 comparison" },
      " for the square slot.",
    ],
  },
  {
    question: "When should I stop buying a 1-inch 20×25×1 filter?",
    answer: [
      "Stay with 1-inch when the cabinet is 1-inch, MERV 8 or 11 meets the house, the frame stays rigid, and you will change the pad. Stop when you want MERV 13 as a lifestyle, when the pad is always packed at 30 days, or when the installer already noted high static. The next page is ",
      { href: "/1-inch-vs-4-inch-merv-13", label: "upgrading the cabinet" },
      ".",
    ],
  },
  {
    question: "Can one 20×25×1 pack cover the furnace and the return grille?",
    answer: [
      "Only when both slots are 20×25×1. Some houses use a 16×25×1 or a 16×20×1 at the furnace and a 20×25×1 at a return grille. Those are two SKUs. Confirm both slots before you subscribe.",
    ],
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/20x25x1-furnace-filters" },
  openGraph: { ...openGraphImage, title, description, url: "/20x25x1-furnace-filters" },
};

export default function Size20x25Page() {
  return (
    <article className="ff-article">
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/20x25x1-furnace-filters",
          dateModified: "2026-12-12",
        })}
      />
      <JsonLd data={faqPageJsonLd(faq)} />
      <GuideHero
        kicker="20×25 face"
        title="20×25×1 furnace filters, compared without fake scores"
        dek="A nominal 20×25×1 is usually about 19½ × 24½ × ¾ inches. Most homes with a healthy return should buy MERV 11."
      />

      <div className="prose-fit mt-10">
        <p>
          <strong>20×25×1</strong> is a nominal. The cardboard you slide into the rack is usually
          about <strong>19½ × 24½ × ¾ inches</strong>. If a “20×25” pad is truly 20.00 by 25.00, it
          will buckle or refuse the door. Measure the opening, then confirm the actual dimensions
          on the carton. The{" "}
          <Link href="/furnace-filter-size-depth-chart">size and depth chart</Link> lists other
          faces the same way — including the more common{" "}
          <Link href="/16x25x1-furnace-filters">16×25×1</Link> and{" "}
          <Link href="/16x20x1-furnace-filters">16×20×1</Link>.
        </p>
        <Callout title="Arrow toward the furnace">
          The airflow arrow on a 20×25×1 points at the equipment, not at the room. A backwards
          filter still “fits.” It loads faster and can dump dust into the blower. Rotating a 20×25
          to read as 25×20 does not change that rule.
        </Callout>

        <h2>More face than 16×25 — still a 1-inch pack</h2>
        <p>
          A 20×25 opening is about a quarter more face area than a 16×25. At the same system CFM
          that extra cardboard lowers face velocity a little. It is why some 20×25×1 racks tolerate
          a step up in MERV that a smaller 1-inch slot would not. It is not a 4-inch media cabinet.
          Depth still decides how much media you actually have.
        </p>
        <p>
          Treat the extra inches as headroom, not as a license to run 1-inch MERV 13 as a lifestyle.
          That is the same{" "}
          <Link href="/merv-11-vs-13-1-inch">MERV 11 vs 13 in 1-inch</Link> argument, applied to
          the size most people buy after 16×25 — including larger residential returns and a lot of
          commercial slide-in racks.
        </p>

        <h2>MERV 8 / 11 / 13 on this exact face</h2>
        <p>
          The face area is fixed. Raising MERV on a 1-inch 20×25 therefore raises resistance unless
          you also add depth. ASHRAE 52.2 MERV is a particle-size efficiency scale, not a comfort
          score and not a medical claim. We will not invent a Pascal number for a SKU we did not
          test. Read the data sheet’s initial resistance and the furnace or air-handler manual.
        </p>
      </div>

      <div className="table-scroll mt-6">
        <table>
          <caption className="sr-only">MERV 8, 11, and 13 behavior in a 20x25x1 slot</caption>
          <thead>
            <tr>
              <th scope="col">MERV</th>
              <th scope="col">What it is for</th>
              <th scope="col">In a 20×25×1 slot</th>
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

      <AmazonShopExamples face="20x25x1" />

      <div className="prose-fit mt-10">
        <p>
          On this face, MERV 8 is still the low-resistance everyday pad — if you change it. MERV 11
          is the usual 1-inch step most houses can take when the return is healthy. MERV 13 remains
          the tightest common 1-inch combo: more plausible here than in a small 16×25 slot, still
          the first place a PSC furnace with a long flex return loses CFM. A dirty MERV 11 can
          out-restrict a clean MERV 13. Loading writes the real product.
        </p>
        <Callout title="A larger span bows easier" tone="warn">
          Cheap 20×25×1 frames sag across the long side. Once the cardboard cups, air bypasses the
          media and the MERV on the box is theater. Prefer a rigid frame, and do not leave a
          loaded pad in until it is felted.
        </Callout>

        <h2>Do not order the neighbor size</h2>
        <p>
          20×25 is not <Link href="/20x20x1-furnace-filters">20×20</Link>, not{" "}
          <Link href="/20x30x1-furnace-filters">20×30</Link>, and not 16×25. A filter that “almost” fits either leaks or
          collapses. Some houses use a 16×25×1 or{" "}
          <Link href="/16x20x1-furnace-filters">16×20×1</Link> at the furnace and a 20×25×1 at a
          return grille — they are two SKUs, not a six-pack of whichever was on sale. Confirm both
          slots before you subscribe.
        </p>
        <p>
          20×25 and 25×20 are the same cardboard rotated. Match the door so the pad seats flat and
          the arrow still faces the equipment. A 20×25×4 will not crush into a 1-inch door; a
          1-inch pad standing in a 4-inch cabinet wastes the media area you already paid for. If
          the rack is already 4 inches, use the{" "}
          <Link href="/20x25x4-furnace-filters">20×25×4 comparison</Link>. See also{" "}
          <Link href="/1-inch-vs-4-inch-merv-13">1-inch vs 4-inch MERV 13</Link>.
        </p>

        <h2>Brand classes, not a leaderboard</h2>
        <p>
          FilterFit groups 20×25×1 products the way a careful shopper already thinks — retail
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
          Easy to grab at a hardware store in 20×25×1 — this is a stocked face, not a special
          order. You are often buying an MPR number. Treat MPR 1000 as the everyday MERV 11-class
          pad and the higher MPR 1-inch SKUs as the pressure-drop experiment. The brand class is
          convenience and consistent sizing, not a secret lab score.
        </p>
        <h3>Value pleated (Aerostar-style)</h3>
        <p>
          Usually printed MERV 8 / 11 / 13, sold in multi-packs online. Useful when you want the
          ASHRAE word on the box. Inspect the frame harder on this size than on 16×25: a floppy
          20×25×1 will bow in the rack and leak around the sides, which defeats the MERV you paid
          for. Confirm the actual (not nominal) dimensions before you buy a six-pack.
        </p>
        <h3>Direct / cut-to-size (Filterbuy-style)</h3>
        <p>
          The same 20×25 face is also sold as 20×25×2, 20×25×4, and 20×25×5. That is the reason
          this class exists, and why 20×25×4 shows up as a typical aftermarket media-cabinet
          upgrade. If your door says 20×25×1, do not order a 4-inch pad and crush it. If you have
          a media cabinet, do not keep stuffing 1-inch pads in the deep slot — use the depth you
          already paid for, and start with the{" "}
          <Link href="/20x25x4-furnace-filters">20×25×4 comparison</Link>.
        </p>

        <h2>Change interval: hours beat the calendar</h2>
        <p>
          20×25 is a standard commercial slide-in as well as a residential one. More runtime
          loads a 1-inch pad faster, even with the extra face area. Pets, renovation dust, and a
          furnace that never shuts off in winter do the same thing in a house. A printed
          “90-day” or “six-month” claim is a marketing interval, not a measurement of your
          return.
        </p>
        <p>
          Honest 1-inch habits on this face: MERV 8 often 30–90 days; MERV 11 closer to 30–60
          with pets; MERV 13 only if you will actually pull it on a short interval and the
          equipment still moves design CFM. A black 20×25×1 is a blower restriction no matter
          what MERV it started as.
        </p>

        <h2>When to stay 20×25×1 — and when to stop</h2>
        <p>
          Stay 1-inch if the cabinet is 1-inch, MERV 8 or 11 meets the house, the frame stays
          rigid, and you will change the pad. Stop staying 1-inch if you want MERV 13 as a
          lifestyle, if the current pad is always packed at 30 days, or if the installer already
          noted high static. Then the next page is{" "}
          <Link href="/1-inch-vs-4-inch-merv-13">upgrading the cabinet</Link>, not a thicker
          marketing claim on the same thin pad.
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
      <RelatedGuides except="/20x25x1-furnace-filters" />
    </article>
  );
}

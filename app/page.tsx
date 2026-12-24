import Script from "next/script";
import { modelGuides } from "@/lib/model-guides";
import Image from "next/image";
import { FilterDiagram } from "@/components/filter-diagram";
import type { Metadata } from "next";
import Link from "next/link";
import { DecisionTree } from "@/components/decision-tree";
import { amazonLinkAttrs, amazonSearchUrl } from "@/lib/amazon";
import { sizeChart } from "@/lib/filters";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Furnace filter size chart and MERV comparison",
  description: "Find your furnace filter size, compare actual dimensions, and check MERV 8, 11 and 13 options for a replacement that matches your existing filter.",
  alternates: { canonical: "/" },
};

const notes = [
  {
    title: "MERV is not a safety rating",
    body: (
      <>
        ASHRAE 52.2 MERV describes particle-size efficiency. It does not say your blower can
        push the required CFM through that media in a 1-inch slot. Read{" "}
        <Link className="ff-text-link" href="/merv-13-safe-for-furnace">
          when MERV 13 is safe
        </Link>
        .
      </>
    ),
  },
  {
    title: "Depth beats a printed MERV",
    body: (
      <>
        Four inches of MERV 13 usually flows more like a thin MERV 8–11 than like a 1-inch MERV
        13, because there is more media and lower velocity. See{" "}
        <Link className="ff-text-link" href="/1-inch-vs-4-inch-merv-13">
          1-inch vs 4-inch
        </Link>
        .
      </>
    ),
  },
  {
    title: "Measure the rack",
    body: (
      <>
        A “16×25×1” is a nominal. The cardboard is usually closer to 15½ × 24½ × ¾. Use the{" "}
        <Link className="ff-text-link" href="/furnace-filter-size-depth-chart">
          size and depth chart
        </Link>{" "}
        before you order a six-pack.
      </>
    ),
  },
] as const;

const homeBuys = [
  {
    label: "16×25×1 MERV 11",
    keywords: "16x25x1 merv 11 furnace filter multi pack",
    subtag: "ff-home-16x25x1",
  },
  {
    label: "20×25×1 MERV 11",
    keywords: "20x25x1 merv 11 furnace filter multi pack",
    subtag: "ff-home-20x25x1",
  },
  {
    label: "16×25×4 MERV 13",
    keywords: "16x25x4 merv 13 furnace filter multi pack",
    subtag: "ff-home-16x25x4",
  },
  {
    label: "AprilAire UK213",
    keywords: "AprilAire UK213 TriPure MERV 13 filter upgrade rails",
    subtag: "ff-home-aprilaire",
  },
  {
    label: "Levoit Core 300",
    keywords: "Levoit Core 300-P / Core 300S-P Original filter, two-pack",
    subtag: "ff-home-levoit",
  },
  {
    label: "everydrop Filter 4",
    keywords: "everydrop by Whirlpool refrigerator water filter 4 EDR4RXD1 1 pack",
    subtag: "ff-home-everydrop",
  },
] as const;

export default function HomePage() {
  return (
    <div>
      <Script src="/illustration.js" strategy="afterInteractive" />
      <section className="ff-intro">
        <div className="ff-wrap ff-cover">
          <div>
            <p className="ff-kicker">Furnace filter size chart</p>
            <h1 className="ff-display">Find your replacement filter</h1>
            <p className="ff-lede">Start with the three numbers on the frame. Compare the actual dimensions before ordering, even if the label matches.</p>
            <div className="ff-choices">
              <a href="#sizes">Browse 20 sizes ↓</a>
              <Link href="/furnace-filter-size-depth-chart#compare">Check the fit →</Link>
            </div>
          </div>
          <FilterDiagram />
        </div>
      </section>
      <section className="ff-wrap ff-hero" aria-label="Filter directory">
        <section id="models" className="ff-models" aria-labelledby="model-heading">
          <h2 id="model-heading">Have a model number?</h2>
          <ul>
            {modelGuides.map(guide => (
              <li key={guide.path}>
                <Link href={guide.path}>
                  <strong>{guide.name} <span aria-hidden="true">→</span></strong>
                  {guide.product}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <div className="ff-directory" id="sizes">
          {[1, 4].map(depth => (
            <section key={depth}>
              <h2>{depth}-inch filters</h2>
              <ul>
                {sizeChart.filter(row => row.nominal.endsWith(`×${depth}`)).map(row => (
                  <li key={row.nominal}>
                    <Link href={`/${row.nominal.replaceAll("×", "x")}-furnace-filters`}>{row.nominal}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-5">
          <a className="ff-text-link" href="#picker">Other depths and MERV ratings</a>
        </p>
      </section>

      <section className="ff-wrap ff-hero ff-shop" aria-labelledby="home-quick-buy">
        <h2 id="home-quick-buy" className="ff-section-title">Shop replacement filters</h2>
        <p className="mt-2 text-sm text-ink-soft">
          Amazon searches, not tested picks. As an Amazon Associate I earn from qualifying purchases.
        </p>
        <ul className="ff-searches">
          {homeBuys.map((item) => (
            <li key={item.subtag}>
              <a
                className="ff-buy"
                aria-label={`Search Amazon for ${item.keywords}`}
                href={amazonSearchUrl(item.keywords, item.subtag)}
                {...amazonLinkAttrs}
              >
                {item.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="picker" className="ff-band">
        <div className="ff-wrap">
          <DecisionTree />
        </div>
      </section>

      <div className="ff-wrap ff-home-rest">
        <section className="ff-notes">
          {notes.map((note) => (
            <article key={note.title} className="ff-note">
              <h2 className="ff-card-title">{note.title}</h2>
              <p className="ff-card-copy">{note.body}</p>
            </article>
          ))}
        </section>

        <section className="ff-section-head" aria-labelledby="comparison-chart">
          <Image src="/pleated-pair.webp" alt="" width={600} height={568} unoptimized className="filter-pair" />
          <h2 id="comparison-chart" className="ff-section-title">
            Furnace filter comparison chart
          </h2>
          <div className="prose-fit mt-6">
            <p>
              The capture column lists ASHRAE 52.2 minimums for E1, E2, and E3. A filter can test
              above its minimum. FilterFit did not test the filters in this chart.
            </p>
            <h3>MERV 8, MERV 11, and MERV 13</h3>
          </div>
          <div className="table-scroll mt-6">
            <table>
              <caption className="sr-only">
                MERV 8, MERV 11, and MERV 13 compared by particle capture, typical use, and airflow
              </caption>
              <thead>
                <tr>
                  <th scope="col">Rating</th>
                  <th scope="col">What it captures</th>
                  <th scope="col">Typical use</th>
                  <th scope="col">Airflow</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold text-ink">MERV 8</td>
                  <td>
                    No minimum on E1 (0.3 to 1.0 μm). At least 20% on E2 (1.0 to 3.0 μm) and 70% on
                    E3 (3.0 to 10.0 μm). Lint, dust, and pollen-scale particles.
                  </td>
                  <td>Low-resistance everyday filter in a 1-inch slot. It protects the blower from lint.</td>
                  <td>
                    Usually the lowest initial resistance of these three in a 1-inch slot. A loaded
                    filter is still a restriction.
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold text-ink">MERV 11</td>
                  <td>
                    At least 20% on E1 (0.3 to 1.0 μm), 65% on E2 (1.0 to 3.0 μm), and 85% on E3
                    (3.0 to 10.0 μm).
                  </td>
                  <td>The usual everyday target for a 1-inch rack when the return is healthy.</td>
                  <td>
                    Tighter than MERV 8. A dirty MERV 11 can restrict more than a clean MERV 13.
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold text-ink">MERV 13</td>
                  <td>
                    At least 50% on E1 (0.3 to 1.0 μm), 85% on E2 (1.0 to 3.0 μm), and 90% on E3
                    (3.0 to 10.0 μm). Finer household particles. It is not a HEPA room filter.
                  </td>
                  <td>
                    The rating to run in a 4-inch cabinet. A 1-inch MERV 13 is the tightest common
                    combination.
                  </td>
                  <td>
                    Highest common resistance in a 1-inch slot. It can be fine on a variable-speed
                    air handler with a large return. It can choke a PSC furnace with a small slot.
                    A 4-inch MERV 13 has more media and lower velocity.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="prose-fit">
            <h3>1-inch and 4-inch depth</h3>
          </div>
          <div className="table-scroll mt-6">
            <table>
              <caption className="sr-only">
                1-inch and 4-inch furnace filter depth compared by replacement interval, airflow, and
                fit
              </caption>
              <thead>
                <tr>
                  <th scope="col">Depth</th>
                  <th scope="col">Replacement interval</th>
                  <th scope="col">Airflow</th>
                  <th scope="col">Fit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-semibold text-ink">1 inch</td>
                  <td>
                    MERV 8 is often 30 to 90 days. MERV 11 is closer to 30 to 60 days with pets.
                    MERV 13 is often 30 to 45 days in winter. Change the filter when the media loads,
                    or when that range arrives.
                  </td>
                  <td>Least media, and the highest face velocity at a given MERV.</td>
                  <td>
                    A retail slide-in. The nominal 1-inch filter is often about ¾ inch thick. Do not
                    force a 4-inch filter into this slot.
                  </td>
                </tr>
                <tr>
                  <td className="font-semibold text-ink">4 inch</td>
                  <td>
                    Longer than the same face in 1 inch. MERV 11 is often 60 to 90 days. A 4-inch
                    MERV 13 still needs a look. A 6-month or 12-month carton claim is a sticker.
                  </td>
                  <td>
                    More media and lower velocity. A 4-inch MERV 13 often flows closer to a 1-inch
                    MERV 8 or MERV 11 than to a 1-inch MERV 13.
                  </td>
                  <td>
                    A media cabinet. Match the actual depth. Do not leave a 1-inch filter in the deep
                    slot.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="ff-section-head">
          <h2 className="ff-section-title">Guides</h2>
          <p className="ff-section-copy">
            Bookmark the page that matches the decision you are actually making — not a doorway list
            of every size on earth. Size pages such as{" "}
            <Link className="ff-text-link" href="/16x25x1-furnace-filters">
              16×25×1 furnace filters
            </Link>{" "}
            include disclosed Amazon Associates search examples for that face.
          </p>
          <ul className="ff-guide-grid mt-6">
            {guides.map((guide) => (
              <li key={guide.href} className="ff-guide-card">
                <p className="ff-kicker">{guide.kicker}</p>
                <Link className="ff-card-title-link" href={guide.href}>
                  {guide.title}
                </Link>
                <p className="ff-card-copy">{guide.dek}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

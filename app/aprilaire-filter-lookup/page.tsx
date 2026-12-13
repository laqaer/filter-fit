import type { Metadata } from "next";
import Link from "next/link";
import { PartGuide } from "@/components/part-guide";
import { airCabinets } from "@/lib/catalog";
import { openGraphImage, twitterWithImage } from "@/lib/metadata";

const title = "AprilAire filter lookup by model and part number";
const description = "Match AprilAire cabinets and older filter numbers like 210, 213 and 413 to TriPure upgrade kits. Check whether you need rails or just a refill.";
const path = "/aprilaire-filter-lookup";
export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { ...openGraphImage, title, description, url: path },
  twitter: { ...twitterWithImage, title, description },
};

export default function AprilAire() {
  return (
    <PartGuide items={airCabinets} title={title} path={path} example="Try 1210, 213 or UK413"
      intro="Start with the cabinet number inside the door and the part on your old filter. Each row maps an original part to a first-time TriPure kit. Already have upgrade rails? Check the refill number instead.">
      <h2>What replaces an AprilAire 213?</h2>
      <p>For a first conversion from the original 213 in a 1210 or 1620 cabinet, AprilAire lists UK213 with rails. A 210 in the same cabinet maps to UK211. That last digit matters: the kits have different MERV ratings. Confirm the approved media for your system.</p>
      <h2>Is the cabinet number enough?</h2>
      <p>No. It narrows the family but does not tell you which rails are installed. For example, a 1410 can show up beside both 410 and 413. Check the number on the installed media. If it disagrees with the cabinet instructions, ask AprilAire before buying.</p>
      <p>Sources: <a href="https://www.aprilaire.com/docs/default-source/product-owners-manuals/air-purifier/model-1110-1210-1310-1410-1510-1610-1620-media-air-cleaner-owners-manualda51a925956e49d38184ad5d316b3265.pdf#page=3">original cabinet chart, page 3</a>, <a href="https://shop.aprilaire.com/collections/air-filters">AprilAire kit numbers</a> and <a href="https://www.aprilaire.com/whole-house-products/aprilaire-air-filter-guide">upgrade rail guide</a>.</p>
      <p>Have a cardboard panel instead? Use the <Link href="/furnace-filter-size-depth-chart">furnace filter size checker</Link>.</p>
    </PartGuide>
  );
}

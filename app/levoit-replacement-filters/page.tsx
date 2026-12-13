import type { Metadata } from "next";
import Link from "next/link";
import { PartGuide } from "@/components/part-guide";
import { purifiers } from "@/lib/catalog";
import { openGraphImage, twitterWithImage } from "@/lib/metadata";

const title = "Levoit replacement filters by air purifier model";
const description = "Compare Levoit Core, Vital and LV-H132 replacement filters. Find the full model on the label and distinguish standard, pet and smoke variants.";
const path = "/levoit-replacement-filters";
export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { ...openGraphImage, title, description, url: path },
  twitter: { ...twitterWithImage, title, description },
};

export default function Levoit() {
  return (
    <PartGuide items={purifiers} title={title} path={path} example="Try Core 300, 400S or LV-H132"
      intro="Look on the purifier’s rating label for the family and full model. A number like 200S can appear on two different machines. Use the family first, then check the cartridge name.">
      <h2>Do the Core 300-P and 300S-P use the same filter?</h2>
      <p>Levoit lists its <a href="https://levoit.com/products/core-300-replacement-filter-2-pack">original two-pack</a> for both. That does not make every Core cartridge interchangeable. For a specialty filter, check the exact list of supported models on the box.</p>
      <h2>Core or Vital? Read past the number.</h2>
      <p>Searching for 200S returns both families. Compare the whole label before choosing a variant. An air purifier cartridge is not a furnace panel: a MERV number or the outside dimensions alone won’t identify the replacement.</p>
      <p>Model and variant names come from <a href="https://levoit.com/collections/replacement-filter-new">Levoit’s filter catalog</a>. Pet and smoke are manufacturer names, not our performance ratings. These examples do not cover every model.</p>
      <p>For a whole-home cabinet, see the <Link href="/aprilaire-filter-lookup">AprilAire model chart</Link>.</p>
    </PartGuide>
  );
}

import { HouseholdPage, guideMetadata } from "@/components/household-guide";
import { miele } from "@/lib/household";

export const metadata = guideMetadata(miele);

export default function MielePage() {
  return (
    <HouseholdPage guide={miele}>
      <h2>Does a Miele C1 use GN or FJM?</h2>
      <p>Look for the word before C1. The Classic C1 uses GN with a blue mounting plate. The Compact C1 and Complete C1 use FJM with a red plate. Check <a href="https://www.mieleusa.com/cs/cleaning-products/vacuum-cleaner-bags-and-filters-1378">Miele’s bag guide</a> if the plate and label disagree.</p>
      <h2>Which filter comes in the box?</h2>
      <p>The GN XL pack includes eight bags, two motor filters and two exhaust filters. GN Allergy XL also has eight bags but includes a HEPA filter and is listed for Complete C2 and C3. A Classic C1 owner should not assume that the shared GN name makes the whole kit compatible.</p>
      <p>For models not shown here, check the <a href="https://www.mieleusa.com/c/finder-for-miele-vacuum-cleaner-dustbags-and-filters-7193.htm">Miele bag and filter finder</a>. Compare the box contents before ordering an additional exhaust filter.</p>
    </HouseholdPage>
  );
}

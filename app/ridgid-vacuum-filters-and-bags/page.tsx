import { HouseholdPage, guideMetadata } from "@/components/household-guide";
import { ridgid } from "@/lib/household";

export const metadata = guideMetadata(ridgid);

export default function RidgidPage() {
  return (
    <HouseholdPage guide={ridgid}>
      <h2>Which bag fits a six-gallon RIDGID?</h2>
      <p>Check the model label first. The <a href="https://www.ridgid.com/us/en/6-gallon-nxt-wet-dry-vac">HD0600</a> takes a size C bag (VF3501). The older <a href="https://www.ridgid.com/us/en/6-gallon-wet-dry-vac">WD0670</a> takes a size B bag (VF3503). They share the VF4000 general debris filter, so the old filter code alone won’t tell you which bag to buy.</p>
      <h2>Why are there two HEPA entries?</h2>
      <p>RIDGID lists HEPA material and HEPA filters separately. For example, the WD0670 list names VF6000 but not VF8000. Match the actual part code in your manual. A filter name doesn’t certify a vacuum for hazardous materials.</p>
      <p>Missing model? Check the <a href="https://store.ridgid.com/us/en/vacuum-filters">RIDGID parts catalog</a> rather than rounding to the next tank size.</p>
    </HouseholdPage>
  );
}

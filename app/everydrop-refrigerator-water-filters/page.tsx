import { HouseholdPage, guideMetadata } from "@/components/household-guide";
import { everydrop } from "@/lib/household";

export const metadata = guideMetadata(everydrop);

export default function EverydropPage() {
  return (
    <HouseholdPage guide={everydrop}>
      <h2>EDR4RXD1 or EDR4RXV2P?</h2>
      <p>Both are Filter 4. The first is one cartridge. Whirlpool lists the second as a two-pack. Check the quantity on the actual listing: the pack code can appear alongside the single cartridge number.</p>
      <h2>What if I only have the refrigerator model?</h2>
      <p>Enter the full appliance model in the <a href="https://www.everydropwater.com/content/everydropv2/en_us/water-filter-finder.html">official everydrop finder</a>. Then compare that result with the cartridge and package codes above. Do not rely on cap color alone.</p>
      <h2>Is the two-pack a better buy?</h2>
      <p>Divide the total for the pair by two and compare that with the delivered cost of one. A lower cost per cartridge only helps if you expect to use both in the same refrigerator.</p>
    </HouseholdPage>
  );
}

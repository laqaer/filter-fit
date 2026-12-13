import Link from "next/link";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  return (
    <header className="ff-header">
      <div className="ff-wrap ff-header-bar">
        <Logo />
        <nav aria-label="Primary" className="ff-nav">
          <Link href="/#sizes">Sizes</Link>
          <Link href="/furnace-filter-size-depth-chart#compare">Fit check</Link>
          <Link href="/#picker">MERV picker</Link>
          <Link href="/aprilaire-filter-lookup">AprilAire</Link>
          <Link href="/levoit-replacement-filters">Levoit</Link>
        </nav>
      </div>
    </header>
  );
}

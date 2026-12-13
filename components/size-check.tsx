"use client";

import { useState } from "react";
import { compareDimensions, dimensions } from "@/lib/measurements";

export function SizeCheck({ expanded = false }: { expanded?: boolean }) {
  const [current, setCurrent] = useState("");
  const [listing, setListing] = useState("");
  const original = dimensions(current);
  const candidate = dimensions(listing);
  const differences = original && candidate ? compareDimensions(original, candidate) : null;
  return (
    <details className="ff-check" open={expanded}>
      <summary>Compare two actual sizes</summary>
      <p className="mt-1 text-sm">
        Enter width × height × depth in inches, in the same order. Use actual measurements,
        not the size in the product title. Decimals and fractions like 19½ or 3 5/8 work.
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label>Current filter
          <input value={current} onChange={e => setCurrent(e.target.value)}
            maxLength={60} placeholder="19½ x 24½ x 3⅝" />
        </label>
        <label>Replacement listing
          <input value={listing} onChange={e => setListing(e.target.value)}
            maxLength={60} placeholder="19.5 x 24.5 x 4.38" />
        </label>
      </div>
      <p role="status" className="mt-3 text-sm font-semibold">
        {differences === null
          ? (current && !original) || (listing && !candidate)
            ? "Use three positive measurements separated by x, for example 19.5 x 24.5 x 3.75."
            : "Enter both sets of measurements to compare."
          : differences.length
            ? `Different ${differences.join(", ")}. Check the manufacturer’s specifications before ordering. We don’t round measurements.`
            : "All three measurements match. Confirm the replacement part and MERV rating in your equipment manual, too."}
      </p>
    </details>
  );
}

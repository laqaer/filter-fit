"use client";

import { useState } from "react";
import { amazonLinkAttrs, amazonSearchUrl } from "@/lib/amazon";
import type { Replacement } from "@/lib/catalog";

const normalize = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

export function PartFinder({ items, example }: { items: Replacement[]; example: string }) {
  const [term, setTerm] = useState("");
  const key = normalize(term);
  const original = items.filter(item => item.option.startsWith(key + " →"));
  const matches = original.length ? original : items.filter(item => !term.trim() || (key && [item.model, item.option, item.search]
    .some(field => normalize(field).includes(key))));
  return (
    <section className="ff-lookup" aria-label="Replacement filters">
      <div className="ff-find">
        <label htmlFor="part">Model or part number</label>
        <input id="part" type="search" autoComplete="off" placeholder={example}
          value={term} onChange={e => setTerm(e.target.value)} />
        <span role="status">{matches.length} of {items.length} options</span>
        {term && <button type="button" onClick={() => setTerm("")}>Clear</button>}
      </div>
      <p className="ff-explain">Search results can include other models. Verify the part and seller before ordering.
        As an Amazon Associate I earn from qualifying purchases.</p>
      {!matches.length && <p className="ff-empty">No match here. Try just the code on the label or check the manufacturer’s guide below. Don’t substitute a similar number.</p>}
      <ul>
        {matches.map(item => (
          <li className="ff-part" key={item.id} id={item.id}>
            <h2>{item.model}</h2>
            <div><strong>{item.option}</strong><p>{item.note}</p></div>
            <a href={amazonSearchUrl(item.search)} {...amazonLinkAttrs}
              aria-label={`Search Amazon for ${item.search}`}>Search Amazon ↗</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

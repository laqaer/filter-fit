"use client";

import { useState } from "react";
import { findParts, type HouseholdGuide } from "@/lib/household";
import { amazonLinkAttrs, amazonSearchUrl } from "@/lib/amazon";

export function HouseholdFinder({ guide }: { guide: HouseholdGuide }) {
  const [model, setModel] = useState("");
  const [group, setGroup] = useState("");
  const [code, setCode] = useState("");
  const groups = [...new Set(guide.parts.map(part => part.group))];
  const choice = guide.choices.find(c => c.label === model);
  const matches = findParts(guide.parts, model, group, code);
  const reset = () => {
    setModel("");
    setGroup("");
    setCode("");
  };

  return (
    <section aria-label="Find a replacement" className="ff-tool">
      <div className="ff-controls">
        <label>{guide.label}
          <select value={model} onChange={e => setModel(e.target.value)}>
            <option value="">Show all</option>
            {guide.choices.map(c => <option key={c.label}>{c.label}</option>)}
          </select>
        </label>
        <label>{guide.groupLabel}
          <select value={group} onChange={e => setGroup(e.target.value)}>
            <option value="">Show all</option>
            {groups.map(g => <option key={g}>{g}</option>)}
          </select>
        </label>
        <label>Part number
          <input type="search" placeholder={"e.g. " + guide.example} value={code}
            autoComplete="off" spellCheck={false} onChange={e => setCode(e.target.value)} />
        </label>
        <button type="button" onClick={reset}>Reset</button>
      </div>
      <div className="ff-tally">
        <strong role="status">{matches.length} of {guide.parts.length} options</strong>
        <p>{choice?.note ?? guide.hint} {choice?.source && <a href={choice.source}>Model details ↗</a>}</p>
      </div>
      {!matches.length ? (
        <div className="ff-no-match">
          <h2>No matching part in this guide</h2>
          <p>Check the model suffix and the part number. Don’t substitute a similar code.</p>
          <button type="button" onClick={reset}>Clear all filters</button>
        </div>
      ) : (
        <>
          <p className="ff-explain">As an Amazon Associate I earn from qualifying purchases. Links search Amazon by part number. Confirm the model and pack size on the listing.</p>
          <ul>
            {matches.map(part => (
              <li key={part.code} id={part.code} className="ff-option">
                <div><h2>{part.name}</h2><span>{part.code}</span></div>
                <div>
                  <p>{part.detail}</p>
                  <a href={part.source} aria-label={"Manufacturer details for " + part.code}>Manufacturer details ↗</a>
                </div>
                <a className="ff-shop-code" href={amazonSearchUrl(part.search)} {...amazonLinkAttrs}
                  aria-label={"Search Amazon for " + part.search}>Search Amazon ↗</a>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

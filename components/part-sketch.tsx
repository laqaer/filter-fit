import type { HouseholdGuide } from "@/lib/household";

export function PartSketch({ kind }: { kind: HouseholdGuide["illustration"] }) {
  if (kind === "tank") {
    return (
      <svg viewBox="0 0 260 222" aria-hidden="true" fill="none" stroke="#214c3c" strokeWidth="2.7" strokeLinejoin="round">
      <defs><pattern id="grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.1" stroke="none" fill="#b8c8bf"/></pattern>
      <pattern id="pleats" width="6" height="7" patternUnits="userSpaceOnUse"><rect width="6" height="7" fill="#fffcf2" stroke="none"/><path d="M1 0v7" strokeWidth="1.3"/></pattern></defs>
      <rect width="260" height="222" fill="url(#grid)" stroke="none"/>
      <ellipse cx="137" cy="194" rx="112" ry="13" fill="#d9e0d7" stroke="none"/>
      <path d="M45 159v20q65 33 135-1v-22" fill="#214c3c"/>
      <path d="M45 81l5 91q50 24 122 0l6-91" fill="#df814b"/>
      <path d="M51 109q64 17 122 0M63 120l2 42m11-40 1 44m82-48-2 50" strokeWidth="2"/>
      <path d="M39 93v-9q67 14 144-1v10q-57 24-144 0Z" fill="#fffef9"/>
      <path d="M44 85V68l16-25q51-17 103 0l15 26v16q-65 19-134 0Z" fill="#214c3c"/>
      <path d="M72 40V25q0-9 11-9h51q10 0 10 9v13h-12V27H85v12Z" fill="#fffef9"/>
      <path d="m60 44 14 18h78l10-18" fill="#df814b"/>
      <path d="M59 76h14m-15 5h14m81-5h14m-14 5h14" stroke="#fffef9" strokeWidth="2"/>
      <rect x="102" y="69" width="20" height="10" rx="2" stroke="#fffef9" fill="#df814b"/>
      <g fill="#214c3c"><circle cx="63" cy="183" r="14"/><circle cx="160" cy="184" r="14"/><circle cx="113" cy="125" r="23"/></g>
      <g fill="#fffef9"><circle cx="63" cy="183" r="6"/><circle cx="160" cy="184" r="6"/><circle cx="113" cy="125" r="14"/></g>
      <path d="M171 128q34 8 71 0v57q-34 15-71 0Z" fill="url(#pleats)"/>
      <path d="M171 183q35 14 71 0v8q-35 16-71 0Z" fill="#214c3c"/>
      <ellipse cx="206.5" cy="127" rx="35.5" ry="11" fill="#fffef9"/><ellipse cx="206.5" cy="127" rx="21" ry="6" fill="#214c3c"/>
      <path d="M207 105V66h32m-37 34 5 6 5-6" stroke="#d54416" strokeWidth="2"/><circle cx="239" cy="66" r="3" fill="#d54416" stroke="none"/>
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 260 212" stroke="#214c3c" strokeWidth="2.6" strokeLinejoin="round" fill="none">
      <ellipse cx="133" cy="187" rx="92" ry="11" fill="#d3dfcf" stroke="none" />
      {kind === "water" ? (
        <g transform="rotate(17 130 103)">
          {[64, 137].map((x, i) => (
            <g key={x} transform={`translate(${x},10)`}>
              <path d="M9 31V14h6V5h10v9h9V5h10v9h6v17" fill="#c1d3c1" />
              <path d="M0 32q29-8 58 0v128q0 14-29 14T0 160z" fill="#fffcf1"/>
              <path d="M45 31q8 0 12 2v126q0 8-13 11z" fill="#d3dfcf" stroke="none"/>
              <path d="M0 40q29 8 58 0M0 150q29 8 58 0M0 157q29 8 58 0" />
              <path d="M0 60q29 7 58 0v45q-29 8-58 0z" fill={i ? "#8f492e" : "#214c3c"} />
              <path d="M14 75h28M14 82h23M14 90h12" stroke="#f9f3e4" />
              <path d="M12 120h34m-34 7h34m-34 6h18" strokeWidth="1.5"/>
            </g>
          ))}
        </g>
      ) : (
        <g transform="rotate(-10 130 100)">
          <path d="M71 26h148l-5 13q12 67 0 122l5 10H71l7-14q-14-65-2-119z" fill="#c3d5c3"/>
          <path d="M40 31h145l-5 10q14 75 0 130l5 11H40l7-11Q33 107 47 41z" fill="#fffcf1"/>
          <path d="M47 41h133M47 171h133M76 41Q61 102 76 171m73-130q17 61 0 130" stroke="#809e88"/>
          <path d="M59 85l14-14h26V54h29v17h28l12 14v44l-10 12H70l-11-12z" fill="#467f94"/>
          <circle cx="113" cy="106" r="28" fill="#d9e7de"/>
          <circle cx="113" cy="106" r="19" fill="#214c3c"/>
          <path d="M106 62h14M66 98h10m-10 8h10m-10 8h10m74-16h10m-10 8h10m-10 8h10" stroke="#fff7df"/>
          <g transform="translate(167 118) rotate(15)">
            <rect width="70" height="63" fill="#f0c582"/>
            {[9, 17, 25, 33, 41, 49, 57].map(x => <path key={x} d={`M${x} 6v51`} strokeWidth="1.8" />)}
          </g>
        </g>
      )}
    </svg>
  );
}

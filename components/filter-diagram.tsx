export function FilterDiagram() {
  return (
    <svg className="ff-diagram" viewBox="0 0 460 297" role="img" aria-label="Where to look on a filter: example frame label 16 by 25 by 1, with the last number marking depth.">
      <defs>
        <pattern id="pleat" height="20" width="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="20" fill="#faf8e8" />
          <path d="M0 0h6v20H0z" fill="#d2ddcb" />
          <path d="M0 0v20" stroke="#829b85" strokeWidth="1.8" />
        </pattern>
      </defs>
      <g transform="matrix(1 -.16 .54 .73 35 87)" stroke="#214c3c" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M0 0h283v195H0z" transform="translate(2 40)" fill="#b8d0b6" stroke="none" />
        <path d="M0 0h283v195H0z" fill="#fbf6df" />
        <path d="M17 17h249v161H17z" fill="url(#pleat)" />
        <path d="M17 17l249 161m0-161L17 178M140 17v161" stroke="#315746" strokeWidth="7" />
        <path d="M17 17l249 161m0-161L17 178M140 17v161" stroke="#f5f1d8" strokeWidth="5" />
        <path d="M0 195h283l-16 29H-16z" fill="#214c3c" />
        <path d="M0 0v195l-16 29V29z" fill="#c7d1a9" />
        <path d="M0 -11v-15m0 8h283m0-8v15M-10 0h-13m7 0v195m-7 0h12" fill="none" />
      </g>
      <g fontSize="17" fontWeight="600" fill="#184636" textAnchor="middle">
        <text transform="translate(159,45) rotate(-9)">25″</text>
        <text transform="translate(48,166) rotate(54)">16″</text>
        <text transform="translate(261,229) rotate(-9)" fill="#fff8d8" letterSpacing="2">16 × 25 × 1</text>
        <path d="M304 226v25h40" stroke="#934524" strokeWidth="1.8" fill="none" />
        <circle cx="304" cy="226" r="3.5" fill="#934524" />
        <text x="386" y="257" fill="#84371c">Depth</text>
      </g>
    </svg>
  );
}

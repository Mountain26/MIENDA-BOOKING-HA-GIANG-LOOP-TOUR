export function LoopBike({ bike, flag }: { bike: string; flag: string }) {
  return (
    <>
<g id={bike} strokeLinecap="round" strokeLinejoin="round">
  <ellipse cy="3" rx="39" ry="6" fill="#234f3c" opacity=".17" />
  <path d="M-27-10h54" stroke="#24493a" strokeWidth="5" />
  <g fill="#214035" stroke="#f7eed7" strokeWidth="2">
    <circle cx="-25" cy="-9" r="11" />
    <circle cx="26" cy="-9" r="11" />
  </g>
  <g fill="#bcc7ad">
    <circle cx="-25" cy="-9" r="4" />
    <circle cx="26" cy="-9" r="4" />
  </g>
  {[-25, 26].map((x) => (
    <g key={x} transform={`translate(${x} -9)`} stroke="#bcc7ad" strokeWidth="1.4">
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur=".8s" repeatCount="indefinite" />
        <path d="M-7 0H7M0-7V7" />
      </g>
    </g>
  ))}
  <path d="m-31-22 15-7 20 1 11-7 10 5-7 10-9 10H-8l-15-10Z" fill="#bc5935" stroke="#24493a" strokeWidth="2" />
  <path d="m26-9-9-25 6-4m-46 11 20 1" fill="none" stroke="#214035" strokeWidth="3" />
  <path d="M24-32h7l-2 7h-6Z" fill="#f7d481" />
  <path d="M-18-32l9 9-5 10m23-19 7 8-7 11" fill="none" stroke="#24493a" strokeWidth="6" />
  <path d="M-24-55q10-6 15 3l-2 20-15 1Z" fill="#c87544" stroke="#214035" strokeWidth="1.5" />
  <path d="M1-52q11-3 16 8l-1 12-16 2Z" fill="#557d65" stroke="#214035" strokeWidth="1.5" />
  <path d="m8-46 10 8 8-1m-46-12 7 7 13-7" fill="none" stroke="#e7a779" strokeWidth="4" />
  <g fill="#f3ba8c" stroke="#214035" strokeWidth="1.3">
    <circle cx="-16" cy="-63" r="9" />
    <circle cx="11" cy="-61" r="9" />
  </g>
  <g stroke="#214035" strokeWidth="1.5">
    <path d="M-26-62q-2-12 9-13 11 0 12 12h-9l-5 4Z" fill="#dfae61" />
    <path d="M1-60q-3-12 9-13 11 0 12 12h-9l-6 4Z" fill="#ca684a" />
  </g>
  <path d="M-10-61h1m26 2h1m-30 3q2 2 4-1m23 3q2 2 4-1" fill="none" stroke="#684536" strokeWidth="1.15" />
</g>
<g id={flag}>
  <path d="M0-50v-68" stroke="#254635" strokeWidth="2.4" strokeLinecap="round" />
  <g>
    <animateTransform attributeName="transform" type="skewY" values="0;2;0;-2;0" dur="1.6s" repeatCount="indefinite" />
    <path d="M-52-120c15 2 31 2 49-2 15-3 32-5 54-1l-6 15 6 15c-23-3-39-1-54 2-17 4-33 4-49 1l6-15Z" fill="#a6462d" stroke="#f8edd1" strokeWidth="1.5" />
    <text x="-1" y="-103" fill="#fff4d8" textAnchor="middle" fontSize="11" fontWeight="800">
      <tspan x="-1" dy="-3">ĐI HÀ GIANG</tspan>
      <tspan x="-1" dy="11"> THÔI!</tspan>
    </text>
  </g>
</g>

    </>
  );
}

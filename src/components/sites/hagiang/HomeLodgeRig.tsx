export function HomeLodgeRig({ arrivalLighting = false, animatedEntry = arrivalLighting }: { arrivalLighting?: boolean; animatedEntry?: boolean }) {
  return (
    <g>
      <ellipse cx="112" cy="171" rx="94" ry="7" fill="#244f37" opacity=".25" />
      <path d="M42 87h128v70H42Z" fill="#96613b" />
      <path d="M55 46h108v83H55Z" fill="#b0824e" />
      <path d="M163 46h14v83h-14Z" fill="#735036" />
      <path d="m25 60 38-38h100l32 38Z" fill="#9e5031" />
      <path d="m63 22 100 0 32 38-25-7Z" fill="#743f2c" />
      <g stroke="#d28c50" strokeWidth="1.3">
        <path d="M35 53h146M42 46h132M49 39h119M56 32h105" />
        <path d="m70 24-19 34m39-34-9 34m29-34v34m20-34 10 34m10-34 20 34" />
      </g>
      <g stroke="#765133" strokeWidth="1">
        <path d="M55 68h108M55 78h108M55 88h108M55 98h108M55 108h108M55 118h108M42 138h128M42 148h128" />
      </g>
      <path data-lodge-light={arrivalLighting ? "windows" : undefined} d="M63 68h24v32H63Zm72 0h22v32h-22Z" fill="#f2ce7d" />
      <path
        d="M75 68v32m-12-16h24m59-16v32m-11-16h22"
        stroke="#775035"
        strokeWidth="3"
      />
      <path d="M100 77h22v53h-22Z" fill="#483f2d" />
      <g data-lodge-door={animatedEntry ? "entry" : undefined}>
      {animatedEntry && <path d="M100 77h22v53h-22Z" fill="#94613e" />}
      <path data-lodge-light={arrivalLighting ? "door" : undefined} d="M104 81h13v20h-13Z" fill="#d2a968" />
      <circle cx="117" cy="109" r="1.5" fill="#f3d991" />
      </g>
      <path d="M31 112h157v5H31Zm3 18h151v5H34Z" fill="#62452d" />
      <path
        d="M39 112v24m18-24v24m18-24v24m18-24v24m40-24v24m18-24v24m18-24v24m16-24v24"
        stroke="#64452f"
        strokeWidth="3"
      />
      <path
        d="M45 135v34m124-34v34m-65-34-34 34"
        stroke="#67462d"
        strokeWidth="6"
      />
      <path
        d="m94 145 20 0m-27 7h21m-29 7h22m-28 7h22"
        stroke="#c6a477"
        strokeWidth="3"
      />
      <path d="M82 107v-6m55 6v-6" stroke="#543f2e" />
      <rect data-lodge-light={arrivalLighting ? "lantern" : undefined} x="77" y="106" width="10" height="13" rx="3" fill="#efbb67" />
      <rect data-lodge-light={arrivalLighting ? "lantern" : undefined} x="132" y="106" width="10" height="13" rx="3" fill="#efbb67" />
      <path d="M91 48h55v13H91Z" fill="#593c2b" />
      <text
        x="118"
        y="57"
        textAnchor="middle"
        fill="#ffebc0"
        fontSize="5.6"
        letterSpacing="1.1"
      >
        HA GIANG
      </text>
      <g fill="#647c40">
        <ellipse cx="34" cy="151" rx="9" ry="13" />
        <ellipse cx="185" cy="151" rx="11" ry="16" />
      </g>
      <path d="M27 157h14l-2 13h-10Zm150 0h16l-2 13h-12Z" fill="#bd6e47" />
    </g>
  );
}

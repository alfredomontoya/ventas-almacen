export function HeroTree() {
  return (
    <svg
      viewBox="0 0 600 720"
      className="h-auto w-full drop-shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="tajibo-trunk" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3E2723" />
          <stop offset="45%" stopColor="#5D4037" />
          <stop offset="80%" stopColor="#4E342E" />
          <stop offset="100%" stopColor="#2D1B18" />
        </linearGradient>
        <radialGradient id="tajibo-bloom-light" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFF59D" />
          <stop offset="45%" stopColor="#FDD835" />
          <stop offset="85%" stopColor="#FBC02D" />
          <stop offset="100%" stopColor="#F57F17" />
        </radialGradient>
        <radialGradient id="tajibo-bloom-shadow" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FDD835" />
          <stop offset="60%" stopColor="#F9A825" />
          <stop offset="100%" stopColor="#E65100" />
        </radialGradient>
        <path id="tajibo-petal" d="M 0,-6 C 4,-3 5,3 0,7 C -5,3 -4,-3 0,-6 Z" />
      </defs>

      <g opacity="0.95">
        <ellipse cx="290" cy="675" rx="135" ry="12" fill="#FBC02D" opacity="0.35" />
        <ellipse cx="240" cy="674" rx="14" ry="4" fill="#FDD835" />
        <ellipse cx="265" cy="678" rx="18" ry="5" fill="#F9A825" />
        <ellipse cx="315" cy="676" rx="20" ry="5" fill="#FDD835" />
        <ellipse cx="345" cy="673" rx="15" ry="4" fill="#FBC02D" />
        <ellipse cx="210" cy="676" rx="10" ry="3" fill="#FFF59D" />
        <ellipse cx="375" cy="677" rx="12" ry="3.5" fill="#F9A825" />
        <circle cx="255" cy="672" r="3" fill="#FFF59D" />
        <circle cx="305" cy="679" r="3.5" fill="#FBC02D" />
        <circle cx="330" cy="671" r="2.5" fill="#FFF59D" />
      </g>

      <g>
        <path
          d="M 268,676 C 271,610 266,530 262,465 C 258,415 268,385 292,362 C 265,340 215,310 155,295 L 160,286 C 218,300 264,326 296,348 C 295,315 285,275 268,238 L 278,233 C 294,268 304,305 308,338 C 332,302 365,270 415,248 L 420,257 C 374,278 344,308 322,344 C 365,332 420,328 475,338 L 473,348 C 418,339 366,344 324,358 C 314,378 318,395 300,408 C 286,422 284,455 288,495 C 293,555 298,615 302,676 Z"
          fill="url(#tajibo-trunk)"
        />
        <path
          d="M 225,312 Q 195,345 162,368 M 368,282 Q 405,305 445,298 M 292,292 Q 250,260 215,245 M 338,348 Q 375,375 405,392"
          stroke="#4E342E"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      <g fill="#4A5D23" opacity="0.85">
        <ellipse cx="145" cy="245" rx="22" ry="12" transform="rotate(-25 145 245)" />
        <ellipse cx="215" cy="185" rx="26" ry="14" transform="rotate(15 215 185)" />
        <ellipse cx="325" cy="165" rx="28" ry="14" transform="rotate(-10 325 165)" />
        <ellipse cx="435" cy="215" rx="25" ry="13" transform="rotate(20 435 215)" />
        <ellipse cx="475" cy="315" rx="22" ry="11" transform="rotate(35 475 315)" />
        <ellipse cx="185" cy="335" rx="20" ry="10" transform="rotate(-30 185 335)" />
        <ellipse cx="375" cy="365" rx="20" ry="10" transform="rotate(25 375 365)" />
      </g>

      <g className="tajibo-crown">
        <g fill="url(#tajibo-bloom-shadow)">
          <circle cx="135" cy="260" r="46" />
          <circle cx="170" cy="185" r="54" />
          <circle cx="245" cy="145" r="58" />
          <circle cx="335" cy="135" r="62" />
          <circle cx="415" cy="175" r="56" />
          <circle cx="475" cy="245" r="52" />
          <circle cx="485" cy="315" r="42" />
          <circle cx="130" cy="325" r="38" />
          <circle cx="195" cy="355" r="36" />
          <circle cx="385" cy="375" r="35" />
        </g>
        <g fill="url(#tajibo-bloom-light)">
          <circle cx="115" cy="245" r="38" />
          <circle cx="155" cy="215" r="44" />
          <circle cx="195" cy="155" r="46" />
          <circle cx="265" cy="125" r="50" />
          <circle cx="345" cy="118" r="52" />
          <circle cx="410" cy="148" r="48" />
          <circle cx="465" cy="205" r="45" />
          <circle cx="505" cy="275" r="40" />
          <circle cx="450" cy="310" r="42" />
          <circle cx="395" cy="265" r="46" />
          <circle cx="325" cy="225" r="48" />
          <circle cx="255" cy="215" r="46" />
          <circle cx="195" cy="265" r="44" />
          <circle cx="145" cy="305" r="36" />
          <circle cx="225" cy="325" r="34" />
          <circle cx="295" cy="285" r="38" />
          <circle cx="365" cy="325" r="36" />
          <circle cx="435" cy="355" r="32" />
          <circle cx="165" cy="365" r="28" />
          <circle cx="395" cy="395" r="24" />
        </g>
      </g>

      <g>
        <use href="#tajibo-petal" x="155" y="340" fill="#FDD835" className="tajibo-petal tajibo-petal-a" />
        <use href="#tajibo-petal" x="195" y="360" fill="#FFF59D" className="tajibo-petal tajibo-petal-b" />
        <use href="#tajibo-petal" x="230" y="345" fill="#FBC02D" className="tajibo-petal tajibo-petal-c" />
        <use href="#tajibo-petal" x="265" y="370" fill="#FDD835" className="tajibo-petal tajibo-petal-d" />
        <use href="#tajibo-petal" x="315" y="355" fill="#FFF59D" className="tajibo-petal tajibo-petal-e" />
        <use href="#tajibo-petal" x="355" y="375" fill="#F9A825" className="tajibo-petal tajibo-petal-f" />
        <use href="#tajibo-petal" x="395" y="385" fill="#FDD835" className="tajibo-petal tajibo-petal-g" />
        <use href="#tajibo-petal" x="435" y="355" fill="#FBC02D" className="tajibo-petal tajibo-petal-h" />
        <use href="#tajibo-petal" x="175" y="320" fill="#F9A825" className="tajibo-petal tajibo-petal-i" />
        <use href="#tajibo-petal" x="340" y="330" fill="#FDD835" className="tajibo-petal tajibo-petal-j" />
      </g>
    </svg>
  );
}

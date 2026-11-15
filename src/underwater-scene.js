// A submerged ancient city seen through a diver's eyes in open water.
const coral = (x, y, scale, color) => `<g transform="translate(${x} ${y}) scale(${scale})" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
  <path d="M0 0Q-2-30 2-72M1-22l-25-22-2-29M0-40l27-19 8-26M1-58l-13-19-2-17M-25-43l-19-9-4-20M25-58l-3-18M-12-76l-16-5"/>
</g>`;
const fish = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-16 0Q0-14 21 0 0 14-16 0L-29-10v20Z" fill="#a6d9d5"/><path d="m-2-6 8-7 3 9" fill="#71b7bd"/><circle cx="13" cy="-1" r="1.5" fill="#275c72"/></g>`;

export function underwaterScene() {
  return `<div class="drawn-world world-underwater illustrated-theme" data-illustrated-scene="2" aria-label="深海遗城原创水下古城场景插画"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="ocean-depth" x2=".18" y2="1"><stop stop-color="#77cdd0"/><stop offset=".35" stop-color="#368caa"/><stop offset="1" stop-color="#153e64"/></linearGradient>
      <linearGradient id="ocean-rays" x2="0" y2="1"><stop stop-color="#c6f0df" stop-opacity=".38"/><stop offset="1" stop-color="#c6f0df" stop-opacity="0"/></linearGradient>
      <linearGradient id="ocean-floor" x2="0" y2="1"><stop stop-color="#7aa5a6"/><stop offset="1" stop-color="#3c6674"/></linearGradient>
      <radialGradient id="ocean-shell" cx=".35" cy=".2"><stop stop-color="#9eb29b"/><stop offset="1" stop-color="#486f68"/></radialGradient>
      <linearGradient id="ocean-manta" x2=".25" y2="1"><stop stop-color="#416e82"/><stop offset="1" stop-color="#244961"/></linearGradient>
    </defs>
    <path d="M0 0h960v600H0Z" fill="url(#ocean-depth)"/>
    <path d="M0 17q210-24 428 3t532-6M40 43q220-17 422 5t423-8" stroke="#b4e2d7" stroke-width="4" opacity=".22"/>
    <path d="m245 0-156 468h138L330 0Zm93 0 41 401h91L397 0Zm160 0 193 434h127L560 0Z" fill="url(#ocean-rays)" opacity=".65"/>
    <path d="M0 315q112-87 191-5l74 56 93-66 30 300H0Zm960-70q-90 30-142 109l-71 86-62 160h275Z" fill="#285d79" opacity=".55"/>
    <path d="M0 427q109-62 226-21t160 33 159-27 173-17 242-31v236H0Z" fill="url(#ocean-floor)"/>
    <g fill="#71989c" stroke="#b2c6bd" stroke-width="2" stroke-linejoin="round">
      <g opacity=".48">
        <path d="M456 308h152v17H456Zm10 17h17v101h-17Zm42 0h17v101h-17Zm42 0h17v101h-17Zm42 0h16v101h-16Z"/>
        <path d="m447 307 86-49 86 49ZM445 425h176v12H445Zm-12 12h202v12H433Z"/>
      </g>
      <path d="M186 454V254h82v200h-25V300q0-44-29-44v198Zm-12-200h106v-18H174Z" opacity=".85"/>
      <path d="M703 427V260h65v167h-22V282q0-23-21-23v168Zm-12-167h89v-17h-89Z" opacity=".78"/>
      <path d="M259 280q0-149 178-149v31q-147 0-147 118Zm178-149h23v181h-23Zm-10 179h43v13h-43Z" opacity=".82"/>
      <path d="m362 454 9-97 28-12 12 109Zm-3-96h58v-16h-58Zm-10 96h72v13h-72Z"/>
      <path d="m566 450 56-33 79 13-40 30Zm-148 38 61-26 76 4-43 32Zm-106 65 75-38 84 5-57 44Z" opacity=".7"/>
    </g>
    <path d="M0 506q114-46 194-18t137 33m281-16q158-72 348-39" stroke="#aed1c5" stroke-width="3" opacity=".28"/>
    <path d="M0 453q61-38 122-2l68 91H0Zm960-37q-49-6-92 42l-43 86h135Z" fill="#456f79"/>
    ${coral(85, 489, 1.35, '#bca998')}${coral(207, 449, .7, '#bd8f80')}${coral(852, 475, 1.15, '#90b3a0')}${coral(756, 440, .7, '#c9ab8f')}
    <g transform="translate(653 215) rotate(-8)">
      <path d="M-16 8Q-93-30-157-24q39 33 81 59 42 12 60-7 16 19 59 7 43-24 81-59Q64-32-16 8Z" fill="url(#ocean-manta)" stroke="#78aaa9" stroke-width="1.5"/>
      <path d="M-29 13q13-19 29 0l6 31-22 13-19-15Z" fill="#3c7383"/><path d="M-15 49q18 58-23 98" stroke="#2d586f" stroke-width="3" stroke-linecap="round"/>
      <path d="m-29 17-10-14m35 14 10-14" stroke="#3c7383" stroke-width="7" stroke-linecap="round"/>
    </g>
    <g transform="translate(398 279) rotate(12)">
      <path d="m-36 2-48-37q-10-9-13 2l32 45m58-8 35-29q15-9 12 6L17 20m-41 10-26 33q-11 12-12-2l16-36m46 0 21 20q12 4 7-8L13 13" fill="#79a99d"/>
      <ellipse rx="43" ry="28" fill="url(#ocean-shell)" stroke="#adc6ae" stroke-width="2"/><path d="m-24-17 25-5 23 8 6 18-15 16-27-1-16-17Zm0 0-12-1m10 19-15 5m30 12-4 9m30-10 9 6M24-14l12-1" stroke="#ced4ab" stroke-width="1.5" opacity=".6"/>
      <path d="M38-7q24-5 30 6-8 14-30 10Z" fill="#92b8a3"/><circle cx="58" cy="-1" r="2" fill="#24586a"/>
    </g>
    ${Array.from({ length: 15 }, (_, i) => fish(120 + i * 37, 188 + (i % 4) * 19, .28 + (i % 3) * .13)).join('')}
    ${fish(745, 325, .75)}${fish(805, 346, .55)}${fish(260, 360, .5)}
    <g fill="#d2eddf" opacity=".25">${Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 137 + 43) % 960}" cy="${100 + (i * 61) % 340}" r="${1 + (i % 3) * .5}"/>`).join('')}</g>
    <path d="M0 600V523q94-73 184-5l112 82Zm960 0V486q-106-55-190 29l-83 85Z" fill="#245666"/>
    ${coral(52, 602, 1.7, '#bc9e90')}${coral(181, 581, 1.3, '#91b9a6')}${coral(889, 595, 1.8, '#b8b698')}${coral(748, 572, 1.1, '#9a8390')}
    <g stroke="#8abfaf" stroke-width="3" opacity=".65"><path d="M289 600q-33-77-76-102m31 42-48-8m58 30-44-5M698 600q20-52 52-70m-33 44 48-9"/></g>
    <g class="dive-bubbles" fill="#e6f9ee" fill-opacity=".05" stroke="#c1ece0" stroke-opacity=".5" stroke-width="1.2">
      <circle cx="329" cy="531" r="8"/><circle cx="319" cy="498" r="4"/><circle cx="335" cy="469" r="5"/><circle cx="325" cy="427" r="2.5"/>
      <circle cx="616" cy="553" r="6"/><circle cx="625" cy="516" r="3"/><circle cx="609" cy="484" r="4.5"/><circle cx="620" cy="449" r="2"/>
    </g>
  </svg></div>`;
}

// Original illustrations preserve each world's identity when generation is unavailable.
const wrap = (theme, label, art) => `<div class="drawn-world world-${theme} illustrated-theme" aria-label="${label}原创场景插画"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">${art}</svg></div>`;

export function spaceCover() {
  const shoulders = 'M128 216C247 216 312 216 348 196C373 182 372 151 390 120C411 84 445 69 480 69C519 69 553 87 574 120C590 151 590 182 616 196C653 216 723 216 832 216';
  return wrap('space', '星际穿越卡冈图雅黑洞封面', `
    <defs>
      <linearGradient id="hole-sky" x2=".4" y2="1"><stop stop-color="#071718"/><stop offset=".55" stop-color="#0b191c"/><stop offset="1" stop-color="#091320"/></linearGradient>
      <radialGradient id="hole-halo"><stop stop-color="#f4e7e2" stop-opacity=".32"/><stop offset=".42" stop-color="#b0a4a4" stop-opacity=".26"/><stop offset=".72" stop-color="#7c8686" stop-opacity=".09"/><stop offset="1" stop-color="#647979" stop-opacity="0"/></radialGradient>
      <radialGradient id="hole-shadow" cx=".4" cy=".35"><stop stop-color="#414247"/><stop offset=".6" stop-color="#242b2d"/><stop offset="1" stop-color="#111a1c"/></radialGradient>
      <linearGradient id="hole-lens" x2="0" y2="1"><stop stop-color="#f9e4d9"/><stop offset=".24" stop-color="#fff5ee"/><stop offset=".65" stop-color="#fff8ed"/><stop offset="1" stop-color="#efcbb6"/></linearGradient>
      <linearGradient id="hole-stream"><stop stop-color="#b87b60" stop-opacity="0"/><stop offset=".22" stop-color="#c2997c" stop-opacity=".45"/><stop offset=".4" stop-color="#fff3e4"/><stop offset=".62" stop-color="#fffaf0"/><stop offset=".8" stop-color="#d0a083" stop-opacity=".5"/><stop offset="1" stop-color="#b87b60" stop-opacity="0"/></linearGradient>
      <linearGradient id="cover-ship-metal"><stop stop-color="#91a5ad"/><stop offset=".45" stop-color="#e5ebe4"/><stop offset=".6" stop-color="#c3cfce"/><stop offset="1" stop-color="#55717f"/></linearGradient>
      <linearGradient id="cover-ship-exhaust" x2="0" y2="1"><stop stop-color="#c9f7ff" stop-opacity=".9"/><stop offset="1" stop-color="#5eaeed" stop-opacity="0"/></linearGradient>
      <filter id="hole-bloom" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="18"/></filter>
      <filter id="hole-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
      <filter id="hole-fibres" x="-20%" y="-40%" width="140%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".02 .16" numOctaves="2" seed="12" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="2.2"/><feGaussianBlur stdDeviation=".55"/></filter>
    </defs>
    <path d="M0 0h960v600H0Z" fill="url(#hole-sky)"/>
    <ellipse cx="480" cy="200" rx="289" ry="263" fill="url(#hole-halo)"/>
    ${Array.from({length:74},(_,i)=>`<circle cx="${(i*137+19)%960}" cy="${(i*83+7)%600}" r="${i%17===0?1:.5}" fill="#eee7d7" opacity="${.15+i%5*.08}"/>`).join('')}
    <g transform="rotate(-26 480 202)">
      <ellipse cx="480" cy="202" rx="111" ry="120" fill="url(#hole-shadow)"/>
      <ellipse cx="480" cy="202" rx="119" ry="130" stroke="#fff0e4" stroke-width="43" opacity=".65" filter="url(#hole-bloom)"/>
      <ellipse cx="480" cy="202" rx="118" ry="128" stroke="url(#hole-lens)" stroke-width="24" opacity=".95" filter="url(#hole-soft)"/>
      <ellipse cx="480" cy="202" rx="138" ry="146" stroke="#dfc4b5" stroke-width="1.2" opacity=".28" filter="url(#hole-soft)"/>
      <ellipse cx="480" cy="202" rx="100" ry="111" stroke="#fff1dc" stroke-width="1.1" opacity=".45"/>
      <path d="${shoulders}" stroke="url(#hole-stream)" stroke-width="28" opacity=".7" filter="url(#hole-bloom)"/>
      <path d="${shoulders}" stroke="url(#hole-stream)" stroke-width="13" opacity=".8" filter="url(#hole-soft)"/>
      <path d="M87 224Q480 202 873 224" stroke="url(#hole-stream)" stroke-width="26" opacity=".8" filter="url(#hole-bloom)"/>
      <path d="M97 222Q480 203 863 222" stroke="url(#hole-stream)" stroke-width="13" filter="url(#hole-soft)"/>
      <g stroke="url(#hole-stream)" filter="url(#hole-fibres)">
        ${Array.from({length:20},(_,i)=>`<path d="M${88+i*3} ${205+i*1.7}Q480 ${188+i*1.5} ${872-i*3} ${205+i*1.7}" stroke-width="${i%4===0?1.4:.7}" opacity="${.2+i%5*.1}"/>`).join('')}
      </g>
      <ellipse cx="480" cy="202" rx="116" ry="127" stroke="#fff8ef" stroke-width="9" opacity=".28" filter="url(#hole-bloom)"/>
    </g>
    <g class="cover-spacecraft" transform="translate(551 349) rotate(32) scale(.85)">
      <path d="m-7 14-2 27m16-27 2 27" stroke="url(#cover-ship-exhaust)" stroke-width="4" filter="url(#hole-soft)"/>
      <path d="M0-24 7-4 24 13 6 9 4 18h-8l-2-9-18 4L-7-4Z" fill="url(#cover-ship-metal)" stroke="#8399a3" stroke-width=".8"/>
      <path d="M0-24v37m-6-4-13 1M6 9l13 1" stroke="#e1e9e2" stroke-width=".8" opacity=".7"/>
      <path d="m0-13 3.5 10L0 1-3.5-3Z" fill="#193544" stroke="#91c4d4" stroke-width=".6"/>
      <path d="M-7 12v5m14-5v5" stroke="#d1f7ff" stroke-width="2"/>
    </g>
  `);
}

export function themedScene(theme) {
  if (theme === 'space') return wrap(theme, '星际穿越', `
    <defs><linearGradient id="space-sky" x2="0" y2="1"><stop stop-color="#0c1b36"/><stop offset="1" stop-color="#2d586c"/></linearGradient><radialGradient id="space-planet" cx=".35" cy=".25" r=".8"><stop stop-color="#aac6d8"/><stop offset=".5" stop-color="#457f9b"/><stop offset="1" stop-color="#203b66"/></radialGradient><linearGradient id="space-deck" x2="0" y2="1"><stop stop-color="#93aab1"/><stop offset="1" stop-color="#324b5b"/></linearGradient></defs>
    <path d="M0 0h960v600H0Z" fill="url(#space-sky)"/>
    <ellipse cx="445" cy="153" rx="410" ry="56" transform="rotate(-24 445 153)" fill="#668296" opacity=".12"/>
    ${Array.from({ length: 85 }, (_, i) => `<circle cx="${(i * 137 + 29) % 960}" cy="${(i * 79 + 17) % 380}" r="${i % 5 === 0 ? 1.5 : .7}" fill="#e5f5f3" opacity="${.3 + i % 6 * .1}"/>`).join('')}
    <ellipse cx="691" cy="177" rx="223" ry="45" transform="rotate(-22 691 177)" stroke="#adced1" stroke-width="12" stroke-opacity=".35"/>
    <circle cx="691" cy="177" r="122" fill="url(#space-planet)"/>
    <path d="M585 134q97-32 211 20m-211 27q125-36 223 15m-206 28q98-27 187 10" stroke="#b2d3d3" stroke-width="10" stroke-opacity=".15"/>
    <path d="M487 256q218 29 412-164" stroke="#c6ded8" stroke-width="8" stroke-opacity=".55"/>
    <circle cx="396" cy="151" r="17" fill="#879eac"/><circle cx="884" cy="299" r="8" fill="#a2b8bc"/>
    <path d="M0 0h960v25H0ZM0 0h30v446H0Zm930 0h30v446h-30Z" fill="#48606a"/>
    <path d="M0 420 450 349 960 415v185H0Z" fill="url(#space-deck)"/>
    <path d="m0 510 471-121 489 119m-489-119-44 211m44-211 220 211" stroke="#b7d0cf" stroke-opacity=".25" stroke-width="2"/>
    <path d="M0 353 359 320m234 0 367 35" stroke="#b4c6c7" stroke-width="7"/><path d="M0 366 358 334m237 0 365 35" stroke="#77d9df" stroke-width="2"/>
    <path d="M80 345v82m178-99v74m454-71v76m168-59v80" stroke="#5c7c89" stroke-width="7"/>
    <g transform="translate(145 293)"><path d="m-84 46 90-87 53 32 56 54-76-9-11 39-37-17-23-26Z" fill="#c2d1d0" stroke="#7f9ba7" stroke-width="2"/><path d="m-16 9 28-35 33 19-29 23Z" fill="#1c435a"/><path d="m37 29 55 13-37 10m-87-1-37-10" stroke="#6d929f" stroke-width="4"/><path d="m0 65 19 5" stroke="#91eef1" stroke-width="4"/></g>
    <path d="M67 562h123m583 0h123" stroke="#8cd9db" stroke-width="4" stroke-opacity=".7"/>
  `);
  if (theme === 'palace') return wrap(theme, '云顶天宫雪山古墓', `
    <defs><linearGradient id="tomb-depth" x2="0" y2="1"><stop stop-color="#1b2a2c"/><stop offset=".7" stop-color="#263b3b"/><stop offset="1" stop-color="#49483b"/></linearGradient><radialGradient id="tomb-lamp"><stop stop-color="#e2b46b" stop-opacity=".55"/><stop offset="1" stop-color="#e2b46b" stop-opacity="0"/></radialGradient></defs>
    <path d="M0 0h960v600H0Z" fill="url(#tomb-depth)"/>
    <path d="M0 0h230l-17 98 34 39-38 112H0Z" fill="#7895a0"/><path d="m0 108 82-41 54 53 79-54-15 109H0Z" fill="#c9d5d0" opacity=".8"/>
    <path d="M236 0h724v97L729 65l-211 50-165-42-117 47Z" fill="#323b38"/><path d="M236 0 215 249 121 350H0v250h960V0H887v388H775V101H667v319H285V98Z" fill="#38443d"/>
    <path d="M273 115h406v313H273Z" fill="#142929"/><path d="M338 170h278v255H338Z" fill="#3f6357" stroke="#93846a" stroke-width="7"/>
    <path d="M477 170v255m-131-235h260m-260 216h260" stroke="#95876c" stroke-width="4"/>
    <g stroke="#b4a07a" stroke-opacity=".65" stroke-width="3"><path d="m377 225 37-16 35 16-9 45-26 15-29-15Zm131 0 37-16 35 16-9 45-26 15-29-15Z"/><path d="m391 238 11 7 13-9 18 3m87-1 11 7 13-9 18 3M406 259h17m115 0h17"/><circle cx="414" cy="317" r="21"/><circle cx="545" cy="317" r="21"/><path d="M414 300v34m-17-17h34m114-17v34m-17-17h34"/></g>
    <path d="M284 95h-66v352h66Zm461 0h-66v352h66Z" fill="#586253"/><path d="M223 117h56m-56 292h56m405-292h56m-56 292h56" stroke="#897d62" stroke-width="7"/>
    <g stroke="#9e8b64" stroke-width="2" opacity=".65">${[230, 690].map(x=>`<path d="m${x} 173 20 12 18-12m-38 25 20 12 18-12m-38 25 20 12 18-12m-38 25 20 12 18-12"/>`).join('')}</g>
    <path d="m275 428-180 172h722L674 428Z" fill="#5a5c50"/><path d="m478 429-38 171m-118-121h397m-448 51h496m-552 39h589" stroke="#263a36" stroke-width="3"/>
    <path d="m352 481 40-35 55 14-35 35Z" fill="#303f39"/><path d="m551 527 64-30 54 22-67 38Z" fill="#35453e"/>
    <ellipse cx="207" cy="409" rx="181" ry="125" fill="url(#tomb-lamp)"/><path d="M183 396h24l6 44h-36Z" fill="#8b7854" stroke="#c2a773" stroke-width="2"/><path d="M189 402h13v22h-13Z" fill="#e2ba74"/>
    <path d="M65 322q154 118 168 236" stroke="#b1a27c" stroke-width="3" stroke-dasharray="3 3"/>
    <path d="M42 510h62l-20 24H35Zm760-16h45l29 26h-51Z" fill="#717061"/>
  `);
  return wrap('shanhai', '山海长安修仙', `
    <defs><linearGradient id="immortal-sky" x2="0" y2="1"><stop stop-color="#81bdb7"/><stop offset=".6" stop-color="#dfedda"/><stop offset="1" stop-color="#eacfb4"/></linearGradient><linearGradient id="immortal-rock" x2="0" y2="1"><stop stop-color="#5b9b82"/><stop offset="1" stop-color="#306b66"/></linearGradient></defs>
    <path d="M0 0h960v600H0Z" fill="url(#immortal-sky)"/>
    <circle cx="723" cy="92" r="42" fill="#fff3cc" opacity=".8"/>
    <g fill="#639c90" opacity=".4"><path d="m0 367 116-235 105 227 139-263 97 277 97-169 115 175 108-284 123 263 60-112v233H0Z"/></g>
    <path d="M0 373q121-53 245-5t228-11 247 22 240-21v242H0Z" fill="#e2ece0"/><path d="M0 419q132-57 301-8t219 7 262-16 178 23" stroke="#f4f4e7" stroke-width="35"/>
    <g fill="url(#immortal-rock)"><path d="m93 209 33 109 29-21 36-88Zm492-8 22 80 23-13 32-67Zm109 99 51 132 51-32 38-100Z"/></g>
    <g stroke="#557d68" stroke-width="3"><path d="M80 205h120m380-5h90m15 99h162"/><path d="M99 166v40m81-40v40m416-7v-29m59 29v-29m-51 125v-53m76 53v-53" stroke="#a67359" stroke-width="8"/></g>
    <path d="m66 167 74-38 74 38-18 10H84Zm504 3 55-29 55 29-13 8h-84Zm104 80 93-43 93 43-22 12H697Z" fill="#487f71"/><path d="M83 164h114m386 4h85m20 78h158" stroke="#c9c69b" stroke-width="3"/>
    <path d="M0 551 387 387h249l324 158v55H0Z" fill="#b4ccbc"/><path d="M27 546 400 396h222l302 145M441 411l-61 189m191-189 39 189" stroke="#dbe5d4" stroke-width="4"/>
    <ellipse cx="491" cy="473" rx="104" ry="29" stroke="#5ba795" stroke-width="3" opacity=".65"/><ellipse cx="491" cy="473" rx="67" ry="17" stroke="#f1edb8" stroke-width="2"/>
    <g transform="translate(262 401)" stroke="#f6f0d6" stroke-width="4" stroke-linecap="round"><path d="M0 7q21-22 46 0l3 17H7Z" fill="#f1efd9"/><path d="m45 8 11-26 16-4 9 8-18 12-6 24m-42-1-5 38m34-38 8 38m-12-39 2 34m-19-31-5 32"/><path d="m68-20-1-20 10-12m-9 14-11-10m22 32 11-23 10-6m-9 7-1-14" stroke="#bcbe8f" stroke-width="3"/></g>
    <g transform="translate(357 157) rotate(-13)" stroke="#5d9285" stroke-width="2"><path d="M-20 16h46l9-3-9-3h-46" fill="#e8ecce"/><path d="m0 8 3-12 7 1 6 14" stroke-width="4"/><circle cx="6" cy="-8" r="4" fill="#5d9285"/></g>
    <path d="M822 419q24-47 8-84m-571 48q-21-46-5-79" stroke="#77b5a5" stroke-opacity=".5" stroke-width="3"/>
  `);
}

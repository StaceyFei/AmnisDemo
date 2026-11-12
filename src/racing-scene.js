function car(x, y, scale = 1, color = '#c26b47') {
  return `<g transform="translate(${x} ${y}) scale(${scale})" class="race-car">
    <ellipse cx="8" cy="63" rx="147" ry="19" fill="#202c36" opacity=".4"/>
    <path d="M-127 31q10-27 51-36l43-35h65l48 30q39 7 53 32l4 37-30 8-223-12Z" fill="${color}" stroke="#4a4540" stroke-width="2"/>
    <path d="m-76-5 47-31h60l37 26-77 14Z" fill="#233e50" stroke="#8ba5ad" stroke-width="2"/>
    <path d="M-126 32q77 19 163 5l87-17 7 24-94 20-157-13Z" fill="${color}"/><path d="m-23-34 9 31 51 8" stroke="#caaf8b" stroke-width="2" opacity=".6"/>
    <path d="M-111 29q49 4 98 14m47-10 48-9" stroke="#e9b695" stroke-width="3" opacity=".6"/>
    <ellipse cx="-73" cy="48" rx="24" ry="30" fill="#1f2b33" stroke="#4b565b" stroke-width="3"/><ellipse cx="-73" cy="48" rx="12" ry="19" fill="#a8b5b4"/><ellipse cx="-73" cy="48" rx="6" ry="12" fill="#485c64"/>
    <ellipse cx="85" cy="48" rx="23" ry="29" fill="#1f2b33" stroke="#4b565b" stroke-width="3"/><ellipse cx="85" cy="48" rx="11" ry="18" fill="#a8b5b4"/><ellipse cx="85" cy="48" rx="5" ry="11" fill="#485c64"/>
    <path d="m-65-5 42 9 52 4m-21-49 57 15" stroke="#f0cfac" stroke-width="2" opacity=".6"/>
    <path d="m-126 29 18 4-2 11-18-2m239-15 17-5 2 9-19 6" fill="#dce8dc"/><path d="m-125 51 28 4m66 4 76 4" stroke="#293d47" stroke-width="6"/>
    <path d="m90-1 10-18m-24 1 62 2 13-7-65-3Z" fill="#2b3d48" stroke="#869593" stroke-width="2"/>
  </g>`;
}

export function racingScene() {
  return `<div class="drawn-world world-racing illustrated-theme" data-illustrated-scene="1" aria-label="极速赛车场原创竞速场景插画"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="race-sky" x2="0" y2="1"><stop stop-color="#89a8b9"/><stop offset="1" stop-color="#e7d1af"/></linearGradient>
      <linearGradient id="race-asphalt" x2=".3" y2="1"><stop stop-color="#66727b"/><stop offset="1" stop-color="#39454e"/></linearGradient>
      <linearGradient id="race-infield" x2="0" y2="1"><stop stop-color="#869b7a"/><stop offset="1" stop-color="#586f60"/></linearGradient>
    </defs>
    <path d="M0 0h960v600H0Z" fill="url(#race-sky)"/><circle cx="697" cy="106" r="40" fill="#f6dfae" opacity=".8"/>
    <path d="M0 170q168-42 308-16m261 3q180-25 391-5" stroke="#f3e2c8" stroke-width="15" stroke-linecap="round" opacity=".45"/>
    <path d="m0 295 174-87 163 68 166-111 205 104 121-45 131 59v317H0Z" fill="#768f87"/>
    <path d="M0 304q101-59 197-20t229-5 261-6 273-1v328H0Z" fill="url(#race-infield)"/>
    <g fill="#667b7d" stroke="#a8b7b0" stroke-width="2"><path d="M34 248h207v94H34Z"/><path d="m18 245 34-28h197l-8 28Z" fill="#b8c8c0"/><path d="M43 265h190v29H43Z" fill="#3e5a66"/><path d="M57 306h37v36H57Zm56 0h37v36h-37Zm56 0h37v36h-37Z" fill="#304955"/></g>
    <path d="m736 283 224-26v66l-224 10Z" fill="#a9b7ad"/><path d="m739 294 221-24m-221 36 221-24m-221 36 221-24" stroke="#637985" stroke-width="3"/>
    <path d="M411 296q165-16 260 25t-75 50q-59 8-83 26 133 34 260 90l155 113H136q57-77 204-147t209-98q21-20-147-19Z" fill="url(#race-asphalt)"/>
    <path d="M404 332q171 0 145 23-135 42-209 98T136 600" stroke="#e7ddd0" stroke-width="11"/>
    <path d="M404 332q171 0 145 23-135 42-209 98T136 600" stroke="#ad6455" stroke-width="11" stroke-dasharray="22 20"/>
    <path d="M410 299q147-15 257 23t-70 49q-63 9-84 26 143 35 260 90l155 113" stroke="#eaded0" stroke-width="9"/>
    <path d="M410 299q147-15 257 23t-70 49q-63 9-84 26 143 35 260 90l155 113" stroke="#ad6455" stroke-width="9" stroke-dasharray="19 19"/>
    <path d="M252 596q96-89 226-133m55-21 85 18m-170-83 39-13m100-16 24-2" stroke="#c0c9c2" stroke-width="3" stroke-dasharray="22 24" opacity=".5"/>
    <path d="M0 384q114-20 263-17m477-15 220-10M0 392q114-20 263-17m477-15 220-10" stroke="#d1d8cc" stroke-width="4"/>
    <g stroke="#6b8182" stroke-width="4"><path d="M26 382v41m68-49v35m72-38v31m68-31v28m542-46v34m87-41v36m76-40v40"/></g>
    <path d="M304 353v-131h191v115" stroke="#536d78" stroke-width="7"/><path d="M313 222h173v22H313Z" fill="#d6dbcc"/>
    <g fill="#384f5c">${Array.from({ length: 16 }, (_, i) => `<rect x="${315+i*10}" y="${i%2?233:222}" width="10" height="11"/>`).join('')}</g>
    ${car(603, 343, .24, '#bcc8c6')}${car(395, 415, .62)}
    <path d="M0 544q109-18 230-8m520 46 210 10" stroke="#7b9279" stroke-width="3" opacity=".65"/>
  </svg></div>`;
}

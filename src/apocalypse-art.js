// Original city artwork for unavailable generated scenery.
export function apocalypseScene() {
  const windows = (x, y, columns, rows) => Array.from({ length: columns * rows }, (_, i) => {
    const lit = i % 17 === 4;
    return `<rect x="${x + i % columns * 24}" y="${y + Math.floor(i / columns) * 31}" width="10" height="16" fill="${lit ? '#c1a06a' : '#202e34'}" opacity="${lit ? '.7' : '.65'}"/>`;
  }).join('');
  return `<div class="drawn-world world-apocalypse" aria-label="末世来临原创废墟城市插画"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    <defs><linearGradient id="ruin-sky" x2="0" y2="1"><stop stop-color="#253b48"/><stop offset="1" stop-color="#9a9f8d"/></linearGradient><linearGradient id="ruin-road" x2="0" y2="1"><stop stop-color="#58666a"/><stop offset="1" stop-color="#1c2e34"/></linearGradient><radialGradient id="shelter-light"><stop stop-color="#edc58a" stop-opacity=".65"/><stop offset="1" stop-color="#edc58a" stop-opacity="0"/></radialGradient></defs>
    <path fill="url(#ruin-sky)" d="M0 0h960v600H0z"/>
    <g fill="#405762" opacity=".6"><path d="M265 124h80v260h-80zm99-44h61v308h-61zm234 23h90v287h-90zm110 64h64v222h-64z"/><path d="m498 317 22-229 22 229m-48-60h53m-49-46h44m-37-72h28" fill="none" stroke="#3b5058" stroke-width="4"/></g>
    <path d="M0 85h135l13 25 37-8 18 315H0Z" fill="#3c4d51"/><path d="M760 60h68l17 32 26-11 19 20h70v340H760Z" fill="#384950"/>
    ${windows(16, 119, 7, 7)}${windows(781, 128, 7, 8)}
    <path d="m130 101-11 55 27 33-19 73 25 18-6 97m681-290-22 67 18 54-16 27 20 44" stroke="#24343b" stroke-width="5"/>
    <path d="M0 390 480 336 960 392v208H0Z" fill="url(#ruin-road)"/>
    <path d="m464 360-45 50 39 35-76 155m114-244 40 67-12 65 62 44" stroke="#a2a796" stroke-opacity=".22" stroke-width="3"/><path d="m489 365 3 33m8 31 7 62m15 40 12 69" stroke="#c2bb97" stroke-opacity=".25" stroke-width="5"/>
    <path d="M20 343 45 261h226l31 146H20Z" fill="#576261"/><path d="M88 405V304h119v109" fill="#182b30"/><path d="M101 404v-88h92v91" fill="#0d2028"/><path d="M68 290h163" stroke="#949582" stroke-width="6"/>
    <ellipse cx="149" cy="318" rx="116" ry="92" fill="url(#shelter-light)"/><path d="M140 286h18v9h-18Z" fill="#f0cc86"/>
    <path d="m709 371 11-28h155l18 30v40H706Z" fill="#776c57"/><path d="M731 351h126l13 27H721Z" fill="#2b4048"/><path d="M755 351v26m32-26v26m32-26v26" stroke="#8c8468" stroke-width="3"/><circle cx="736" cy="412" r="14" fill="#192b30"/><circle cx="864" cy="412" r="14" fill="#192b30"/>
    <g stroke="#849880" stroke-width="2" opacity=".6"><path d="m54 438 7-28 5 25 10-17m174 54 8-36 5 25 9-12m489 20 7-33 8 20m134 88 12-44 7 28"/></g>
    <path d="m118 502 150-5m366-40 140-7m-425 72 55-3" stroke="#b2b59c" stroke-opacity=".15" stroke-width="5"/>
    <g stroke="#b6c4c4" stroke-opacity=".16">${Array.from({length:25},(_,i)=>`<path d="m${i*41+14} ${i%5*65+55}-14 45"/>`).join('')}</g>
  </svg></div>`;
}

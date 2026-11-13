import './dream-portal.css';

const polar = (radius, angle) => [300 + radius * Math.cos(angle), 300 + radius * Math.sin(angle)];
const point = coordinates => coordinates.map(value => value.toFixed(2)).join(' ');
const sparkle = '<path d="M0-8 1.6-1.6 8 0 1.6 1.6 0 8-1.6 1.6-8 0-1.6-1.6Z"/>';

function astrolabe() {
  const ticks = Array.from({ length: 96 }, (_, index) => {
    const angle = index * Math.PI / 48;
    return `<path d="M${point(polar(index % 8 === 0 ? 257 : index % 4 === 0 ? 267 : 275, angle))}L${point(polar(282, angle))}" opacity="${index % 4 === 0 ? '.85' : '.35'}"/>`;
  }).join('');
  const sigils = [
    'M-5-7 5 7M5-7-5 7M-7 0H7', 'M0-8V8M-6-3 0-8 6-3M-6 3 0 8 6 3',
    'M-6 7V-7L6 7V-7', 'M-6 0 0-7 6 0 0 7Z', 'M-6-7 0 0 6-7M0 0V8',
    'M-6 7 0-7 6 7M-4 2H4', 'M-6-7V7H6V-7M-6 0H6', 'M0-8 6 0 0 8-6 0ZM0-8V8',
    'M-6-6 6 6M-6 6 6-6M0-8V8', 'M-6-7H6L-6 7H6', 'M-6 7V-7L6 0-6 7',
    'M-6-7 0 0-6 7M6-7 0 0 6 7',
  ];
  return `<svg class="dream-astrolabe" viewBox="0 0 600 600" fill="none" stroke="currentColor" stroke-width=".8">
    <circle cx="300" cy="300" r="290" opacity=".22"/><circle cx="300" cy="300" r="283" opacity=".52"/>
    <circle cx="300" cy="300" r="254" opacity=".3"/><circle cx="300" cy="300" r="223" stroke-dasharray="1 11" opacity=".6"/>
    ${ticks}
    <g opacity=".45"><path d="M300 70 499 415H101ZM300 530 101 185H499Z"/><path d="M70 300 300 70 530 300 300 530Z"/></g>
    ${sigils.map((path, index) => `<g transform="translate(${point(polar(238, index * Math.PI / 6 - Math.PI / 2))}) rotate(${index * 30})"><path d="${path}" stroke-width="1.3"/></g>`).join('')}
    ${[0, 90, 180, 270].map(angle => `<g transform="translate(${point(polar(290, angle * Math.PI / 180))})">${sparkle}</g>`).join('')}
  </svg>`;
}

function butterfly(index, [x, y, size, angle]) {
  return `<span class="dream-butterfly" style="--bx:${x}%;--by:${y}%;--butterfly-size:${size}px;--tilt:${angle}deg;--flight-time:${3.4 + index % 4 * .7}s;--flight-delay:${-index * .53}s;--wing-time:${.42 + index % 3 * .12}s">
    <span class="dream-butterfly-trace"><i></i><i></i><i></i></span>
    <svg viewBox="0 0 44 36" fill="currentColor" stroke="currentColor" stroke-width=".5">
      <g class="dream-wing dream-wing-left">
        <path d="M22 17C17 7 7 0 3 4S6 17 17 20C7 17 4 21 7 26S14 27 15 33L20 24Z"/>
        <path class="dream-wing-vein" d="M21 18 7 6M18 19 8 12M20 22 9 24M17 27 15 24" fill="none"/>
        <g class="dream-wing-dust" stroke="none"><circle cx="6" cy="7" r="1"/><circle cx="9" cy="10" r=".7"/><circle cx="10" cy="24" r=".8"/></g>
      </g>
      <g class="dream-wing dream-wing-right">
        <path d="M22 17C27 7 37 0 41 4S38 17 27 20C37 17 40 21 37 26S30 27 29 33L24 24Z"/>
        <path class="dream-wing-vein" d="M23 18 37 6M26 19 36 12M24 22 35 24M27 27 29 24" fill="none"/>
        <g class="dream-wing-dust" stroke="none"><circle cx="38" cy="7" r="1"/><circle cx="35" cy="10" r=".7"/><circle cx="34" cy="24" r=".8"/></g>
      </g>
      <path d="M22 14V25M22 15Q18 10 18 8M22 15Q26 10 26 8" fill="none" stroke-width="1.2" stroke-linecap="round"/>
    </svg>
  </span>`;
}

function traveler() {
  return `<div class="dream-traveler"><svg viewBox="0 0 100 180" fill="none">
    <defs><linearGradient id="dream-cloak" x1="23" y1="40" x2="75" y2="145" gradientUnits="userSpaceOnUse"><stop stop-color="#354950"/><stop offset=".46" stop-color="#162831"/><stop offset="1" stop-color="#071019"/></linearGradient><linearGradient id="dream-rim" x1="27" y1="40" x2="70" y2="153" gradientUnits="userSpaceOnUse"><stop stop-color="#d6efd9"/><stop offset="1" stop-color="#607b80" stop-opacity=".15"/></linearGradient></defs>
    <ellipse cx="50" cy="171" rx="28" ry="4" fill="#07131c" opacity=".6"/>
    <path d="M39 150 37 170H47L50 147M53 147 56 170H66L62 149" fill="#0a1720"/>
    <path d="M39 39C30 43 26 50 25 62L17 140Q36 155 53 153L82 146C70 118 75 73 64 46L58 39Z" fill="url(#dream-cloak)" stroke="url(#dream-rim)" stroke-width="1.1"/>
    <path class="dream-cloak-hem" d="M30 69Q31 110 19 141Q34 157 53 153L82 146Q68 134 69 99" fill="url(#dream-cloak)" stroke="#83aba6" stroke-opacity=".22"/>
    <path d="M39 42Q49 51 61 42M50 55 48 145M35 71 29 138M61 64 68 138" stroke="#a2beb5" stroke-opacity=".16" stroke-width=".9"/>
    <path d="M43 31V43Q50 47 57 42V30" fill="#3b4a4c"/>
    <path d="M37 29C32 14 39 5 50 5S66 15 63 31L59 38Q49 43 40 36Z" fill="#0a1720" stroke="#a2c9bd" stroke-opacity=".55" stroke-width=".8"/>
    <path d="M38 24Q36 9 49 8Q62 9 62 25M43 35Q50 39 58 34" stroke="#728f8c" stroke-opacity=".2"/>
    <path d="M64 61 74 96 69 108M31 59 24 93 28 104" stroke="#a8c7bc" stroke-opacity=".3" stroke-width=".9"/>
  </svg></div>`;
}

export function dreamPortal() {
  const positions = [[-12,25,28,-24],[4,72,23,20],[17,-9,20,-30],[36,7,15,18],[79,-5,24,26],[105,30,30,-18],[112,68,22,26],[86,92,27,-24],[63,111,17,20],[-6,98,18,-32],[29,85,14,-15],[82,47,16,26],[4,3,13,20],[96,12,16,-14]];
  return `<div class="dream-portal-composition" aria-hidden="true">
    <div class="dream-nebula"></div>
    <div class="dream-starfield">${Array.from({length:64},(_,index)=>`<i style="left:${(index * 37.13 + 8) % 100}%;top:${(index * 23.71 + 3) % 88}%;--star-size:${index % 9 === 0 ? 3 : index % 3 === 0 ? 2 : 1}px;--twinkle:${2.6 + index % 5 * .6}s;--star-delay:${-index * .29}s"></i>`).join('')}</div>
    <svg class="dream-constellations" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width=".7"><path d="m153 285 80-52 58 21 73-81 26 53M1080 185l52 46 87-21 62 90-58 48M220 547l65 55 45-19M1114 568l77-63 43 28" opacity=".28"/><g fill="currentColor" stroke="none">${[[153,285],[233,233],[291,254],[364,173],[390,226],[1080,185],[1132,231],[1219,210],[1281,300],[1223,348],[220,547],[285,602],[330,583],[1114,568],[1191,505],[1234,533]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.7"/>`).join('')}</g></svg>
    <div class="dream-portal-camera">
      <div class="dream-floor"><svg viewBox="0 0 600 600" fill="none" stroke="currentColor" stroke-width="1"><circle cx="300" cy="300" r="282"/><circle cx="300" cy="300" r="238" stroke-dasharray="2 12"/><circle cx="300" cy="300" r="186"/><path d="M300 18 544 441H56ZM300 582 56 159H544ZM18 300H582M300 18V582" opacity=".5"/></svg></div>
      <div class="dream-portal-aura"></div>
      <div class="dream-portal-body">
        <div class="map-entry-lens"><div class="dream-portal-mist"></div></div>
        <svg class="dream-portal-current" viewBox="0 0 600 600" fill="none">
          <circle class="dream-current-glow" cx="300" cy="300" r="273"/>
          <circle class="dream-current-thread" cx="300" cy="300" r="273"/>
          <path class="dream-current-wisp" d="M322 28C472 11 587 180 575 330S428 584 276 573 12 425 26 270 169 14 322 28Z"/>
          <path class="dream-current-wisp dream-current-wisp-inner" d="M299 42C456 17 568 175 559 313S438 564 293 558 34 442 42 288 157 61 299 42Z"/>
          <path class="dream-current-arc" d="M43 281C47 142 161 33 297 31M559 325C548 464 438 568 300 568"/>
        </svg>
        ${astrolabe()}
        <svg class="dream-celestial-orbits" viewBox="0 0 600 600" fill="none" stroke="currentColor" stroke-width=".8"><ellipse cx="300" cy="300" rx="291" ry="103" transform="rotate(-35 300 300)"/><ellipse cx="300" cy="300" rx="283" ry="115" transform="rotate(42 300 300)" opacity=".4"/><g transform="translate(79 430)">${sparkle}</g><g transform="translate(532 135)">${sparkle}</g></svg>
      </div>
      <div class="dream-butterflies">${positions.map((position,index)=>butterfly(index,position)).join('')}</div>
      ${traveler()}
    </div>
    <div class="dream-arrival-veil"></div>
  </div>`;
}

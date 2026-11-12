import { charactersFor, characterBackDesign } from './config/player-characters.js';

function hair(style, trim) {
  const crown = `<path d="M68 42c-1-19 8-27 22-27s24 9 23 27l-4 21q-18 12-37 0Z" fill="url(#player-hair)"/>
    <path d="M76 27q-6 18 0 33m20-37q10 18 8 36" stroke="#d6c9aa" stroke-opacity=".12" stroke-width="1.3"/>`;
  const flow = `<path d="M69 45c-5 27-7 46-10 63q30 15 63 0c-6-28-9-48-9-63Z" fill="url(#player-hair)"/>
    <path d="M74 65q-3 18-5 38m33-43q6 25 9 42" stroke="#ddd2b2" stroke-opacity=".13" stroke-width="1.4"/>`;
  switch (style) {
    case 'manchu': return `${crown}<path d="M62 31C44 29 51 12 66 9l24-3 25 4c18 4 23 21 4 24l-14-8q-15-7-29 0Z" fill="url(#player-hair)"/>
      <path d="m110 19 11 4" stroke="#bba579" stroke-width="2"/><g fill="#d5b6a4"><ellipse cx="116" cy="18" rx="3" ry="5"/><ellipse cx="121" cy="22" rx="5" ry="3"/><ellipse cx="114" cy="26" rx="3" ry="5"/><ellipse cx="110" cy="22" rx="5" ry="3"/></g><circle cx="116" cy="22" r="2" fill="#cabd8f"/><path d="M122 25v16" stroke="#c2b387" stroke-width="1"/>`;
    case 'cap': return `<path d="M88 57q-4 21 2 46" stroke="url(#player-hair)" stroke-width="7" stroke-linecap="round"/><path d="m87 72 5 4-5 5 5 5-4 6" stroke="#777368" stroke-opacity=".4" stroke-width="1.5"/>${crown}<path d="M66 42c0-24 9-30 24-30s24 6 24 30Z" fill="#252923"/><path d="M67 37h46v8H67Z" fill="#343a32"/><circle cx="90" cy="10" r="3" fill="#292f27"/>`;
    case 'low-bun': return `${crown}<ellipse cx="90" cy="62" rx="15" ry="10" fill="url(#player-hair)"/><path d="M78 60q12-8 23 3" stroke="#d5c2a3" stroke-opacity=".16"/>`;
    case 'ponytail': return `${crown}<path d="M92 58c-4 9-3 16 1 22 4 9 9 22 2 35 15-8 17-20 10-33-4-8-3-16-5-24Z" fill="url(#player-hair)"/><path d="M90 59h12" stroke="${trim}" stroke-width="3"/>`;
    case 'braid': return `${crown}<path d="M88 58q-8 10 1 18-8 10 2 17-7 9 3 16" stroke="url(#player-hair)" stroke-width="11" stroke-linecap="round"/><path d="m85 69 10 4-7 9 8 5-5 10 7 5" stroke="#a09274" stroke-opacity=".24" stroke-width="1.5"/><path d="m92 109 5-2" stroke="${trim}" stroke-width="3"/>`;
    case 'half-up':
    case 'topknot':
    case 'braided-half': return `${flow}${crown}<ellipse cx="90" cy="${style==='topknot'?12:20}" rx="${style==='braided-half'?10:11}" ry="8" fill="url(#player-hair)"/><path d="m77 21 27-3" stroke="${trim}" stroke-width="2.5" stroke-linecap="round"/><path d="M73 45q17 14 35-1" stroke="#cab791" stroke-opacity=".25" stroke-width="2"/>`;
    case 'shoulder': return `${flow}${crown}<path d="M76 57q15 8 30 0" stroke="${trim}" stroke-width="2"/>`;
    case 'waves':
    case 'pinned-waves': return `<path d="M67 36q-5 14-2 23-9 12-3 24-7 14 5 17 11-1 13-12 11 10 22 0 7 15 18 10 9-6 0-18 6-14-3-23 4-18-5-28-15-23-36-8Z" fill="url(#player-hair)"/>
      <path d="M71 35q-6 14-2 27-8 13 0 29m37-59q9 16 6 30 7 12 2 29" stroke="#d9ba8b" stroke-opacity=".2" stroke-width="2"/>
      ${style==='waves'?'<path d="m109 26 2 4 5 1-4 3 1 5-4-3-4 2 1-4-3-3 4-1Z" fill="#e6cb87"/>':`<path d="m78 51 24 2" stroke="${trim}" stroke-width="2"/>`}`;
    case 'tousled': return `${crown}<path d="m68 32 3-13 8 2 8-11 9 6 8-3 9 16-11-3-11 4-13-3Z" fill="url(#player-hair)"/>`;
    default: return `${crown}<path d="M70 37q5-17 17-19 13-2 23 14" stroke="#b6a180" stroke-opacity=".15" stroke-width="2"/>`;
  }
}

function details(design, left, right, end) {
  const { detail, trim } = design;
  const belt = `<path d="M${left+5} 162q25 5 ${right-left-10} 0v7q-25 5 -${right-left-10} 0Z" fill="${trim}"/>`;
  switch (detail) {
    case 'begonia': return `<path d="M74 181q-10 10-5 26m2-15 11-7m-12 10-8-9M102 262q8 7 5 21m-1-13 9-6" stroke="#a4b298" stroke-width="1"/>
      <g fill="#d4b9ac" opacity=".8"><circle cx="81" cy="185" r="3"/><circle cx="61" cy="185" r="3"/><circle cx="74" cy="179" r="3"/><circle cx="115" cy="264" r="3"/><circle cx="102" cy="261" r="3"/></g>`;
    case 'coat': return `${belt}<path d="M90 178v${end-190}m-23-95h46" stroke="#182e25" stroke-opacity=".65" stroke-width="1.5"/><path d="M67 90q23 9 46 0l-3-12H70Z" fill="${trim}" opacity=".7"/>`;
    case 'backpack': return `<path d="M${left+6} 87l5 115M${right-6} 87l-5 115" stroke="#293a3d" stroke-width="7"/><rect x="68" y="103" width="45" height="86" rx="12" fill="#40585f" stroke="#829294" stroke-width="1.5"/><rect x="72" y="151" width="37" height="26" rx="4" fill="#4e686e"/><path d="M74 122h32m-33 43h33" stroke="#8c9b96" stroke-width="1.5"/>${belt}`;
    case 'silk': return `${belt}<path d="M${left+2} 90Q${left+10} 190 ${left-5} 296h15Q${left+19} 189 ${left+19} 103ZM${right-2} 90Q${right-10} 190 ${right+5} 296h-15Q${right-19} 189 ${right-19} 103Z" fill="${trim}" opacity=".8"/><path d="M80 167v25M98 167v25" stroke="#81a48d" stroke-width="2"/>`;
    case 'ivory-cloak': return `<path d="M${left} 80q30 10 ${right-left} 0l15 225q-47 16-${right-left+30} 0Z" fill="url(#player-cloak)"/><path d="m74 97-15 203m48-203 14 203M90 93v213" stroke="#a1a98e" stroke-opacity=".35" stroke-width="1.5"/><path d="M${left} 80q30 12 ${right-left} 0" stroke="${trim}" stroke-width="3"/>`;
    case 'stars': return `${design.garment==='dress'?'':belt}<path d="M${left} 80q30 14 ${right-left} 0" stroke="${trim}" stroke-width="5"/><g fill="#dfc183">${[140,210,265].map((y,i)=>`<path d="m${i%2?107:74} ${y} 1 3 4 1-3 2 1 4-3-2-3 2 1-4-3-2 4-1Z"/>`).join('')}</g>${design.garment==='dress'?`<path d="M${left+8} 155q20 7 ${right-left-16} 0" stroke="${trim}" stroke-width="4"/>`:`<path d="M${left} 81 44 271q44 15 92 0L${right} 81q-30 16-${right-left} 0Z" fill="url(#player-cloth)" opacity=".88"/><path d="m71 105-13 162m50-162 14 162" stroke="${trim}" stroke-opacity=".5" stroke-width="2"/>`}`;
    case 'radio': return `${belt}<path d="m${left+7} 90 ${right-left-14} 110" stroke="#384740" stroke-width="5"/><rect x="113" y="93" width="12" height="27" rx="2" fill="#2e3b34"/><path d="M118 94V81" stroke="#2d342c" stroke-width="2"/><path d="M69 183h17m12 0h17" stroke="#454c38" stroke-width="2"/>`;
    case 'cyan': return `${belt}<path d="M${left+5} 83q7 50 11 111M${right-5} 83q-7 50-11 111" stroke="${trim}" stroke-width="9"/><path d="M${left+6} 86q8 49 9 105M${right-6} 86q-8 49-9 105" stroke="#a4ede9" stroke-width="1.6"/><path d="M78 102h24v50H78Z" stroke="#a3bcba" stroke-width="1.5"/><path d="M83 116h14m-14 5h14" stroke="${trim}" stroke-opacity=".5"/>`;
    case 'tailored': return `<path d="M69 81q21 9 42 0" stroke="${trim}" stroke-width="3"/><path d="M90 92v110m0-15v28m-22-76 2 66m40-66-2 66" stroke="#241f1a" stroke-opacity=".5" stroke-width="1.3"/>`;
    case 'scarf': return `${design.garment==='dress'?belt:''}<path d="M67 80q22 14 46 0l-2 15q-22 12-41 0Z" fill="#c6b6cf"/><path d="m104 92 10 53-13 3-7-53Z" fill="#bba9c8"/><path d="m104 103 4 36" stroke="#e4d6e8" stroke-opacity=".6"/><path d="M${left} 106v${end-121}M${right} 106v${end-121}" stroke="${trim}" stroke-width="5"/>`;
    case 'field': return `<path d="M${left} 82q29-12 ${right-left} 0l4 119Q90 213 ${left-4} 201Z" fill="${trim}"/><path d="M69 146h43m-43 9h43m-37 17v24m30-24v24" stroke="#8a9371" stroke-opacity=".5" stroke-width="1.2"/><path d="M72 80q18 8 36 0" stroke="#d9ceb0" stroke-width="4"/>`;
    case 'sport': return `${belt}<path d="M${left} 86q-11 15-11 38M${right} 86q11 15 11 38" stroke="${trim}" stroke-width="3"/><path d="M68 83q22 21 44 0l-1 16q-20 14-41 0Z" fill="#648d9d"/><path d="M69 180h42" stroke="#d1e5df" stroke-opacity=".6" stroke-width="2"/>`;
    default: return '';
  }
}

export function playerHeadBack(theme, gender = 'female') {
  const design = characterBackDesign(theme, gender);
  const manchu = design.hairstyle === 'manchu';
  const longHair = ['cap', 'ponytail', 'braid', 'half-up', 'topknot', 'braided-half', 'shoulder', 'waves', 'pinned-waves'].includes(design.hairstyle);
  const viewBox = manchu ? '0 0 160 166' : longHair ? '52 2 76 116' : '59 10 62 77';
  const artwork = manchu ? `
    <path d="M64 110c4 14 3 29-7 43 14 8 32 8 46 0-10-14-11-29-7-43Z" fill="url(#npc-head-skin)"/>
    <path d="M52 72c-10-4-12 6-8 17 2 7 6 10 11 8m53-25c10-4 12 6 8 17-2 7-6 10-11 8" fill="url(#npc-head-skin)"/>
    <path d="M51 22C31 8 16 18 14 34c-2 13 6 23 17 21l29-13q20-8 40 0l29 13c11 2 19-8 17-21-2-16-17-26-37-12-18-10-40-10-58 0Z" fill="url(#npc-head-hair)"/>
    <path d="M30 20c-9 5-12 15-9 23m109-23c9 5 12 15 9 23" stroke="#aaa28e" stroke-opacity=".25" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M48 57c-1-27 11-42 32-42s33 15 32 42l-4 37c-3 23-13 34-28 34S55 117 52 94Z" fill="url(#npc-head-hair)"/>
    <g stroke="#a49e8a" stroke-linecap="round" fill="none">
      <path d="M76 22C60 37 54 64 65 103m19-81c16 15 22 42 11 81" stroke-opacity=".25" stroke-width="1.3"/>
      <path d="M67 27C55 47 56 74 68 103m25-76c12 20 11 47-1 76" stroke-opacity=".16"/>
      <path d="M80 22v73M61 35c-8 23-3 47 10 66m28-66c8 23 3 47-10 66" stroke-opacity=".1"/>
    </g>
    <ellipse cx="80" cy="112" rx="24" ry="17" fill="url(#npc-head-hair)"/>
    <path d="M59 111c9-12 27-13 40 1M63 117c12-8 23-7 34 0M69 123c8-4 16-4 23-1" fill="none" stroke="#a59b87" stroke-opacity=".25" stroke-width="1.2" stroke-linecap="round"/>
    <path d="m109 30 23 7" stroke="#b4a17c" stroke-width="2.4" stroke-linecap="round"/>
    <g transform="translate(124 31)" fill="#c9aaa0">
      <ellipse cy="-4" rx="3" ry="5"/><ellipse cx="4" rx="5" ry="3"/><ellipse cy="4" rx="3" ry="5"/><ellipse cx="-4" rx="5" ry="3"/>
      <circle r="2.3" fill="#d4c49c"/>
    </g>
    <path d="M130 38v15" stroke="#bbaa82" stroke-width="1.2" stroke-linecap="round"/>
  ` : `<path d="M79 61h22l2 24q-13 8-26 0Z" fill="url(#npc-head-skin)"/>
    ${hair(design.hairstyle, design.trim).replaceAll('url(#player-hair)', 'url(#npc-head-hair)')}`;
  return `<svg class="npc-player-head" viewBox="${viewBox}" fill="none" data-hairstyle="${design.hairstyle}" data-character-gender="${gender}" aria-hidden="true">
    <defs>
      <radialGradient id="npc-head-hair" cx=".4" cy=".24" r=".8"><stop stop-color="#686459"/><stop offset=".38" stop-color="${design.hair}"/><stop offset="1" stop-color="#151d19"/></radialGradient>
      <linearGradient id="npc-head-skin" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#9d8c71"/><stop offset=".5" stop-color="#d1c1a2"/><stop offset="1" stop-color="#a59579"/></linearGradient>
      <linearGradient id="npc-head-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="white"/><stop offset=".86" stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient>
      <mask id="npc-head-mask" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#npc-head-fade)"/></mask>
    </defs>
    <g mask="url(#npc-head-mask)">${artwork}</g>
  </svg>`;
}

export function playerBack(theme, gender = 'female') {
  const male = gender === 'male';
  const character = charactersFor(theme).find(item => item.gender === (male ? 'male' : 'female'));
  const design = characterBackDesign(theme, male ? 'male' : 'female');
  const { garment, cloth, light, dark, trim, trousers } = design;
  const left = male ? 54 : 61, right = 180-left;
  const end = { robe: 314, coat: 278, dress: 293, armor: 223, tunic: 211, shirt: 203, jacket: 211, blazer: 212, suit: 213, vest: 207 }[garment];
  const long = ['robe','dress','coat'].includes(garment);
  const wide = ['robe','dress'].includes(garment);
  const waist = male ? 61 : 68;
  const hem = wide ? (garment==='dress'?37:49) : left-3;
  const sleeve = garment === 'robe' ? 15 : 0;
  return `<div class="follow-player" data-character-name="${character.name}" data-character-gender="${male?'male':'female'}" aria-hidden="true"><div class="player-ground-shadow"></div><div class="player-back-body"><svg viewBox="0 0 180 350" fill="none" role="img" aria-label="${character.name}的探索背影">
    <defs>
      <linearGradient id="player-cloth" x1="35" y1="165" x2="145" y2="165" gradientUnits="userSpaceOnUse"><stop stop-color="${dark}"/><stop offset=".32" stop-color="${cloth}"/><stop offset=".62" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
      <linearGradient id="player-hair" x1="66" y1="20" x2="114" y2="92" gradientUnits="userSpaceOnUse"><stop stop-color="${design.hair}"/><stop offset=".5" stop-color="${design.hair}"/><stop offset="1" stop-color="#191e1b"/></linearGradient>
      <linearGradient id="player-cloak" x1="43" y1="185" x2="139" y2="185" gradientUnits="userSpaceOnUse"><stop stop-color="#acae98"/><stop offset=".5" stop-color="#e8e6cf"/><stop offset="1" stop-color="#c4c6ac"/></linearGradient>
    </defs>
    <g class="player-leg player-leg-left"><path d="M65 202h24l-4 123H63Z" fill="${trousers}"/><path d="m63 322-5 14q-1 5 7 5h20v-19Z" fill="${theme==='fairytale'?'#674d38':'#303731'}"/><path d="M60 336h24" stroke="#beb5a0" stroke-opacity=".3" stroke-width="2"/>${garment==='suit'?`<path d="m65 252 18 1-2 39H64Z" fill="${trim}" opacity=".6"/>`:''}</g>
    <g class="player-leg player-leg-right"><path d="M94 202h24l1 123H97Z" fill="${trousers}"/><path d="m97 322 20-1 6 14q2 6-5 6H97Z" fill="${theme==='fairytale'?'#674d38':'#29312b'}"/><path d="M98 336h23" stroke="#beb5a0" stroke-opacity=".3" stroke-width="2"/>${garment==='suit'?`<path d="m97 253 20-1 1 40H99Z" fill="${trim}" opacity=".6"/>`:''}</g>
    <g class="player-arm player-arm-left"><path d="M${left+4} 81q-17 2-22 36l-10 102 16 3 24-115Z" fill="url(#player-cloth)"/><path d="m33 219-2 19q-1 9 5 10 5 0 6-7l3-19Z" fill="#bd9f84"/><path d="M${left+3} 84Q39 102 ${32-sleeve} 215l${17+2*sleeve} 6 20-119Z" fill="url(#player-cloth)"/><path d="m${32-sleeve} 209 ${17+2*sleeve} 6-1 8-${18+2*sleeve}-6Z" fill="${trim}" opacity="${garment==='robe'?1:.55}"/><path d="m46 126-7 68" stroke="${light}" stroke-opacity=".3" stroke-width="1.3"/></g>
    <g class="player-arm player-arm-right"><path d="M${right-4} 81q17 2 22 36l10 102-16 3-24-115Z" fill="url(#player-cloth)"/><path d="m135 222 3 19q1 7 6 7 6-1 5-10l-2-19Z" fill="#b3977c"/><path d="M${right-3} 84Q141 102 ${148+sleeve} 215l-${17+2*sleeve} 6-20-119Z" fill="url(#player-cloth)"/><path d="m${148+sleeve} 209-${17+2*sleeve} 6 1 8 ${18+2*sleeve}-6Z" fill="${trim}" opacity="${garment==='robe'?1:.55}"/><path d="m134 126 7 68" stroke="${dark}" stroke-opacity=".5" stroke-width="1.3"/></g>
    <path d="M78 60h24v24H78Z" fill="#b99b80"/>
    <path d="M${left} 82q29-13 ${right-left} 0l${180-waist-right} 73q0 40 ${waist-hem} ${end-155}Q90 ${end+12} ${hem} ${end}q${waist-hem} -${end-155} ${waist-hem}-${end-155}Z" fill="url(#player-cloth)"/>
    <path d="M${left} 81q29 12 ${right-left} 0" stroke="${trim}" stroke-width="${theme==='qing'?4:2}"/>
    ${long?`<path d="M90 179v${end-184}M75 179L${hem+11} ${end-5}M105 179L${169-hem} ${end-5}" stroke="${dark}" stroke-opacity=".3" stroke-width="1.5"/><path d="M${hem+1} ${end-8}q40 11 ${178-2*hem} 0" stroke="${trim}" stroke-opacity=".5" stroke-width="3"/>`: `<path d="M${left+5} 105 66 ${end-8}M${right-5} 105L114 ${end-8}" stroke="${dark}" stroke-opacity=".3" stroke-width="1.2"/>`}
    ${details(design, left, right, end)}
    ${hair(design.hairstyle, trim)}
  </svg></div></div>`;
}

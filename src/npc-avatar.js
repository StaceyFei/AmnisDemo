// One original character drawing is shared by the encounter and face view.
import { expansionNpcGear, expansionNpcHead } from './expansion-avatar.js';
import { museumNpc } from './museum-art.js';
import { npcConfig } from './config/npcs.js';
import { divingNpc } from './underwater-avatar.js';
export function npcAvatar(theme, closeup = false, scene = 0, character) {
  const source = closeup ? character?.portraitSource : character?.mapSource;
  if (source && character?.mapSource) {
    return `<img class="npc-art npc-art-realistic" src="${source}" alt="" aria-hidden="true" decoding="${closeup ? 'async' : 'sync'}" data-character-id="${character.characterId}"/>`;
  }
  if (theme === 'diving') return divingNpc(closeup);
  if (theme === 'museum') return museumNpc(scene, closeup);
  if (theme === 'qing') {
    // The trimmed transparent portrait shares the map's bottom/ground anchor.
    return `<svg class="npc-art npc-art-yunxiu" viewBox="${closeup ? '0 -12 240 260' : '0 0 240 620'}" fill="none" aria-hidden="true">
      <image href="${npcConfig.qing.mapSource}" x="20" y="0" width="200" height="620" preserveAspectRatio="xMidYMax meet"/>
    </svg>`;
  }
  const palettes = {
    fairytale: ['#b29dbd', '#ecdeeb', '#837190', '#685447', '#ddc799'],
    jurassic: ['#8e9971', '#d9d0ad', '#4b6448', '#303d31', '#c6aa72'],
    qing: ['#b7a6bc', '#e5d7dd', '#71657f', '#211f29', '#d8bb82'],
    baker: ['#72634f', '#b1a08a', '#423e38', '#302d2b', '#baa77a'],
    palace: ['#707960', '#b0ad8c', '#35483d', '#2d3430', '#ba9f6f'],
    shanhai: ['#8aa99a', '#dce3c9', '#466b62', '#efebde', '#c2b183'],
    apocalypse: ['#68725e', '#a1a58a', '#354744', '#292f2e', '#b39b6e'],
    space: ['#c0d3d8', '#e8eee7', '#4b7288', '#263442', '#8dd1d6'],
    wild: ['#a49d75', '#d0c49b', '#566b54', '#3d3830', '#c4b488'],
    fantasy: ['#63816b', '#a5b798', '#3d5548', '#745743', '#cdb58a'],
    art: ['#939a97', '#dddcd1', '#62696c', '#3c3d41', '#c0b395'],
    extreme: ['#b77971', '#d5aba0', '#416679', '#303d44', '#d7c79f'],
  };
  const [cloth, light, dark, hair, gold] = palettes[theme] || palettes.qing;
  const id = `npc-${theme}-${closeup ? 'face' : 'scene'}`;
  const male = !['qing', 'space', 'wild', 'art', 'fairytale'].includes(theme);
  const practical = ['apocalypse', 'palace', 'space', 'wild', 'art', 'extreme', 'jurassic'].includes(theme);
  const expandedGear = expansionNpcGear(theme, light, dark, gold);
  return `<svg class="npc-art" viewBox="${closeup ? '0 18 240 260' : '0 0 240 620'}" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${id}-robe" x1="45" y1="220" x2="208" y2="500" gradientUnits="userSpaceOnUse"><stop stop-color="${light}"/><stop offset=".48" stop-color="${cloth}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
      <radialGradient id="${id}-skin" cx=".4" cy=".35" r=".8"><stop stop-color="${theme==='wild'?'#d8b695':'#fae6d2'}"/><stop offset=".7" stop-color="${theme==='wild'?'#b98e70':'#e9c6af'}"/><stop offset="1" stop-color="${theme==='wild'?'#936e59':'#c99885'}"/></radialGradient>
      <linearGradient id="${id}-hair"><stop stop-color="${hair}"/><stop offset=".65" stop-color="${hair}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
    </defs>
    <path d="${practical?'M76 348 72 597Q86 609 106 601L118 355M125 355 130 601Q152 609 166 597L162 348':'M77 534 72 597Q86 609 106 601L111 548M128 548 130 601Q152 609 166 597L162 534'}" fill="${theme==='space'?dark:'#363f40'}"/>
    ${!practical && theme !== 'baker' ? `<path d="M70 91Q54 119 68 240L93 261 153 259 178 236Q184 154 168 84Z" fill="url(#${id}-hair)"/>` : ''}
    ${theme==='shanhai'?`<path d="m180 158-46 267" stroke="${gold}" stroke-width="9"/><path d="m179 141-4 22m-9-6 22 4" stroke="#d7e9cb" stroke-width="4" stroke-linecap="round"/>`:''}
    <path d="${practical?'M89 185Q61 190 49 226L23 359Q30 370 51 369L78 286 73 364Q121 373 170 364L162 286 189 369Q210 370 217 359L191 226Q179 193 151 185Z':'M89 185Q61 190 49 226L23 359Q30 370 51 369L78 286 66 552Q121 582 178 552L162 286 189 369Q210 370 217 359L191 226Q179 193 151 185Z'}" fill="url(#${id}-robe)"/>
    <path d="M72 280 84 226M166 280 155 226" stroke="${light}" stroke-opacity=".33" stroke-width="2"/>
    ${expandedGear || (practical?`<path d="M79 360h89m-86 54h21m32 0h23" stroke="${gold}" stroke-width="3"/><path d="m86 192 7 163m61-163-7 163" stroke="${dark}" stroke-width="9"/><rect x="82" y="243" width="29" height="25" rx="3" fill="${dark}"/><rect x="146" y="214" width="23" height="38" rx="3" fill="${dark}"/><path d="M153 216v-23m-2 33h13m-13 7h13" stroke="${gold}" stroke-width="2"/>`:`<path d="M95 304 85 535M146 304 159 535" stroke="${light}" stroke-opacity=".33" stroke-width="2"/>`)}
    ${theme==='space'?`<path d="M78 291h86m-80 19h75m-68 27h64" stroke="${dark}" stroke-width="5"/><path d="M70 205h-17m138 0h-17" stroke="${gold}" stroke-width="8"/><circle cx="97" cy="255" r="7" stroke="${gold}" stroke-width="2"/>`:''}
    <path d="m25 352 25 4-4 25Q33 392 26 380Z M191 356l24-4-1 28Q203 393 194 381Z" fill="url(#${id}-skin)"/>
    <path d="M102 160V194Q120 218 140 194V159" fill="url(#${id}-skin)"/>
    <path d="M87 187 104 182 121 206 140 182 154 188 129 226 111 226Z" fill="${theme === 'baker' ? '#eee4d2' : light}"/>
    <path d="${practical?'M122 209v155':'M122 209V551M67 545Q121 568 177 545'}" stroke="${gold}" stroke-width="3" stroke-opacity=".75"/>
    ${theme === 'baker' ? `<path d="m120 213-10 22 10 57 10-57Z" fill="#424e4a"/><path d="m89 191-18 17 31 47 9-30M152 190l19 18-32 46-9-29" fill="${dark}"/><path d="M84 328h23M143 328h23" stroke="${gold}" stroke-width="2"/>` : practical?'':`<path d="M75 237q15-10 24 5m-20-2q2 17 16 18m52-21q15-10 24 5m-20-2q2 17 16 18" stroke="${gold}" stroke-width="1.5" stroke-opacity=".7"/><circle cx="129" cy="256" r="2" fill="${gold}"/>`}
    <ellipse cx="78" cy="123" rx="8" ry="15" fill="${theme==='wild'?'#aa8167':'#d9b29c'}"/><ellipse cx="164" cy="123" rx="8" ry="15" fill="${theme==='wild'?'#aa8167':'#d9b29c'}"/>
    <path d="M78 91Q79 59 121 57Q163 60 165 91L160 139Q151 170 121 179Q92 171 82 140Z" fill="url(#${id}-skin)"/>
    <path d="M78 109Q64 77 81 57Q97 36 125 43Q168 40 176 73Q182 95 163 111L156 84Q130 87 112 65Q99 84 81 87Z" fill="url(#${id}-hair)"/>
    <path d="M84 79Q101 51 127 54M135 53Q160 58 167 77" stroke="${light}" stroke-opacity=".18" stroke-width="2" stroke-linecap="round"/>
    ${expansionNpcHead(theme, dark, gold)}
    ${theme==='palace'?`<path d="M76 83q43-17 89 0" stroke="#566248" stroke-width="7"/><rect x="108" y="67" width="26" height="18" rx="5" fill="#485447" stroke="${gold}" stroke-width="2"/><circle cx="121" cy="76" r="5" fill="#e7d8a5"/>`:''}
    ${theme === 'qing' ? `<path d="M70 63Q46 55 39 66L45 78 85 77M162 65Q185 54 201 65L196 78 160 77" fill="#302d37"/><path d="m62 65 7-7 6 7-6 8Z" fill="#d7a8b2"/><circle cx="69" cy="65" r="3" fill="${gold}"/><path d="M78 137v16M164 137v16" stroke="${gold}" stroke-width="2"/><circle cx="78" cy="155" r="3" fill="#ece4d2"/><circle cx="164" cy="155" r="3" fill="#ece4d2"/>` : ''}
    ${theme === 'shanhai' ? `<path d="M91 53Q74 41 70 20L59 9M72 28 83 14M151 53q17-12 21-33l11-11m-13 19-11-14" stroke="${gold}" stroke-width="5" stroke-linecap="round"/>` : ''}
    <path d="M89 103Q99 98 109 102M133 102Q144 98 154 103" stroke="${hair}" stroke-width="${male ? 3 : 2}" stroke-linecap="round"/>
    <g class="npc-eyes">
      <path d="M88 116Q99 107 110 116Q99 121 88 116M132 116Q143 107 154 116Q143 121 132 116" fill="#fff5e8"/>
      <ellipse cx="100" cy="115" rx="4" ry="4.5" fill="#484038"/><ellipse cx="142" cy="115" rx="4" ry="4.5" fill="#484038"/>
      <circle cx="100" cy="115" r="2.3" fill="#262626"/><circle cx="142" cy="115" r="2.3" fill="#262626"/>
      <circle cx="101" cy="113.5" r="1" fill="#fff"/><circle cx="143" cy="113.5" r="1" fill="#fff"/>
      <path d="M88 116q11-9 22 0m22 0q11-9 22 0" stroke="#685146" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    <path d="m120 119-3 15q4 3 9 0" stroke="#ba8e7c" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M108 148Q121 154 134 148Q121 162 108 148" fill="#bd8079"/><path d="M109 149q12 3 24 0" stroke="#94615b" stroke-width="1"/>
  </svg>`;
}

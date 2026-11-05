const palettes = {
  museum: [['#d5c9ae', '#6b7563', '#c4ad7b'], ['#b9c7bd', '#566d68', '#c7b48b'], ['#c9b495', '#796a54', '#cfbb8b']],
  fairytale: [['#c4dce3', '#7d9eb8', '#dccba5'], ['#d4c6d6', '#8c789b', '#d9c99e'], ['#e1d7e8', '#a28ead', '#e5d5ac']],
  jurassic: [['#d3c7a2', '#6c7951', '#b8a16d'], ['#e0dcc5', '#7e9581', '#c3ab7a'], ['#9cac85', '#42634b', '#c9b078']],
  wild: [['#c9bd91', '#758469', '#b7a47a'], ['#b6c4a2', '#4e776b', '#c9bb8b'], ['#d6dfd9', '#728f9a', '#bec9b3']],
  fantasy: [['#a4b193', '#496853', '#c8b485'], ['#b5afc6', '#635d81', '#cabb8d'], ['#b4c4c1', '#506674', '#c9b589']],
  art: [['#b8d0be', '#638e86', '#d9c3a3'], ['#ead094', '#b58b4d', '#b7bf91'], ['#deddd3', '#64696a', '#bdb29b']],
  extreme: [['#d6a29a', '#a65c55', '#d9c6a0'], ['#a4c5d0', '#3f758e', '#d4b58f'], ['#bcc9a3', '#657e66', '#c7b594']],
};

export function expansionCostume(theme, outfit = 0, appearance = 0, accessory = 0) {
  if (!palettes[theme]) return null;
  const [light, dark, trim] = palettes[theme][outfit] || palettes[theme][0];
  const id = `expanded-wardrobe-${theme}-${outfit}`;
  if (theme === 'fairytale') return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 460" fill="none"><defs><linearGradient id="${id}" x1="80" y1="220" x2="280" y2="460" gradientUnits="userSpaceOnUse"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
    <path d="M156 180v40q24 19 48 0v-40" fill="#ddbea5"/><path d="M153 213q-52 1-66 40L39 387l36 12 50-106 7 52-76 115h248l-76-115 7-52 50 106 36-12-48-134q-14-39-66-40l-27 22Z" fill="url(#${id})"/>
    <path d="m150 211 30 24 30-24-6 32-24 16-24-16Z" fill="${light}" stroke="${trim}" stroke-width="2"/><path d="M132 345q48 17 96 0m-93 12-39 103m85-109v109m45-103 39 103" stroke="${trim}" stroke-width="2" stroke-opacity=".65"/>
    ${outfit===0?`<path d="M149 254h62l11 109 48 97H90l48-97Z" fill="#f4ede1" fill-opacity=".8"/><path d="m180 347-17-11-10 12 18 8m9-9 17-11 10 12-18 8" fill="${dark}"/>`:outfit===1?`<path d="M138 211q42-22 84 0l36 78-43-27-35 21-35-21-43 27Z" fill="${dark}" stroke="${trim}" stroke-width="2"/>`:`<path d="M129 294q51 29 102 0m-119 97q68 40 136 0" stroke="${trim}" stroke-width="3"/><g fill="#f7ebc8">${[126,154,181,209,237].map((x,i)=>`<circle cx="${x}" cy="${403+i%2*20}" r="2.5"/>`).join('')}</g>`}
    ${appearance===1?`<path d="M102 256q21-38 48-20m60 0q27-18 48 20" stroke="${light}" stroke-width="13"/><path d="M145 274q35 27 70 0" stroke="${trim}" stroke-width="2"/>`:appearance===2?`<path d="M143 217q37-21 74 0l22 51-59-17-59 17Z" fill="${dark}" stroke="${trim}" stroke-width="2"/>`:''}
    ${accessory===1?`<path d="m264 278-26 157" stroke="#c7ac75" stroke-width="4"/><path d="m264 257 6 13 15 2-11 11 2 15-12-8-14 7 3-15-10-11 15-1Z" fill="#f7e4a6" stroke="#c7ac75" stroke-width="1.5"/>`:accessory===2?`<path d="m225 256-15-11-4 14 18 7m1-10 15-11 4 14-18 7" fill="#dcc5d3"/><circle cx="225" cy="258" r="5" fill="#f7f0dc" stroke="${trim}" stroke-width="1.5"/>`:''}
  </svg>`;
  const fantasy = theme === 'fantasy';
  const body = `<path d="M156 180v42q23 19 48 0v-42" fill="#ddbea5"/><path d="M153 211q-55 3-77 42L31 460h298l-45-207q-22-39-77-42l-27 24Z" fill="url(#${id})"/><path d="M106 272 87 460m168-188 18 188" stroke="${dark}" stroke-width="3" stroke-opacity=".5"/>`;
  let detail, ornament = '';
  if (fantasy) {
    detail = `<path d="M150 211 125 260l39 83 16-105 17 105 39-83-27-49" fill="${dark}"/><path d="m151 225 29 14 30-14" stroke="${trim}" stroke-width="3"/><path d="M180 260v200" stroke="${trim}" stroke-width="2"/>
      ${appearance===1?`<path d="M133 276q47 36 94 0m-93 45q46 34 92 0" stroke="${trim}" stroke-width="2"/><path d="m180 298-11 13 11 14 11-14Z" stroke="${trim}" stroke-width="2"/>`:appearance===2?`<path d="m80 260 43-29 26 55-40 32Zm200 0-43-29-26 55 40 32Z" fill="${light}" stroke="${trim}" stroke-width="3"/><path d="M142 276h76l12 115h-100Z" fill="${dark}" stroke="${trim}" stroke-width="2"/><path d="M146 307h68m-72 24h76" stroke="${light}" stroke-width="2"/>`:`<path d="m133 224 92 125" stroke="${dark}" stroke-width="16"/><path d="m133 224 92 125" stroke="${trim}" stroke-width="2"/>`}`;
    if (accessory === 1) ornament = `<circle cx="224" cy="260" r="18" fill="${dark}" stroke="${trim}" stroke-width="2"/><path d="m220 248 13 8-10 13-9-3 10-7-8-4Z" fill="${trim}"/>`;
    if (accessory === 2) ornament = `<path d="M154 246q26 28 52 0" stroke="${trim}" stroke-width="2"/><path d="m180 268-11 22 11 17 11-17Z" fill="#a8d5c7" stroke="${trim}" stroke-width="2"/><path d="M180 276v23" stroke="#e2eee2" stroke-width="2"/>`;
  } else {
    detail = `<path d="m151 212 29 24 29-24 10 26-39 26-39-26Z" fill="${theme==='art'?trim:dark}"/><path d="M180 264v196m-61-163h34v43h-38m92-43h34l4 43h-38" stroke="${trim}" stroke-width="2"/>
      ${appearance===1?`<path d="M134 271h92l17 166H117Z" fill="${dark}" stroke="${trim}" stroke-width="2"/><path d="M148 356h64v41h-64Z" fill="${light}" fill-opacity=".5"/>`:appearance===2?`<path d="m142 229 80 116" stroke="${dark}" stroke-width="14"/><path d="m142 229 80 116" stroke="${trim}" stroke-width="2"/>`:''}`;
    if (theme === 'wild') {
      if (outfit === 2) detail += `<path d="M142 215q38 18 76 0v20q-38 23-76 0Z" fill="${dark}" stroke="${trim}" stroke-width="2"/><path d="M112 352h138m-146 25h152m-151 25h154" stroke="${light}" stroke-width="3" stroke-opacity=".6"/>`;
      detail += `<path d="m105 251 14-13 8 37m128-24-14-13-8 37" stroke="${trim}" stroke-width="3"/>`;
      if (accessory === 1) ornament = `<path d="M149 242q31 44 62 0" stroke="${dark}" stroke-width="3"/><rect x="159" y="270" width="18" height="35" rx="5" fill="#3d5550"/><rect x="185" y="270" width="18" height="35" rx="5" fill="#3d5550"/><path d="M177 282h8" stroke="#3d5550" stroke-width="8"/><circle cx="168" cy="297" r="6" fill="#809e93"/><circle cx="194" cy="297" r="6" fill="#809e93"/>`;
      if (accessory === 2) ornament = `<circle cx="231" cy="277" r="18" fill="#587c6e" stroke="${trim}" stroke-width="3"/><path d="m231 264-5 18 5-4 5 4Z" fill="#e6d4a0"/>`;
    }
    if (theme === 'art') {
      if (outfit === 2) detail += `<path d="m120 271 29 19-29 20-29-20Zm110 81 29 19-29 20-29-20Z" stroke="${light}" stroke-width="2"/><path d="m141 370 36 25 36-25-36-25Z" stroke="${trim}" stroke-width="2"/>`;
      detail += `<path d="m180 237-8 40 11 47 13-45Z" fill="${trim}"/><path d="m120 330 11 6m89-21 10 3m-100 59 10-4m74 25 14 2" stroke="#a9c5a4" stroke-width="6" stroke-linecap="round"/><path d="m135 300 9 3m68 48 7-4" stroke="#d7a1a1" stroke-width="7" stroke-linecap="round"/>`;
      if (accessory === 1) ornament = `<path d="M211 264q31-15 43 5 6 15-13 27-15 8-30-2-10-10 0-30Z" fill="#d8bd89"/><circle cx="216" cy="279" r="4" fill="${dark}"/><circle cx="231" cy="270" r="3" fill="#688bab"/><circle cx="244" cy="278" r="3" fill="#ba7c6c"/><circle cx="233" cy="289" r="3" fill="#88a187"/>`;
      if (accessory === 2) ornament = `<path d="m237 259-12 53" stroke="#bc9360" stroke-width="5" stroke-linecap="round"/><path d="m225 312-5 17q10 1 10-11Z" fill="#557ca2"/><path d="m240 252-3 9" stroke="#a9b9b4" stroke-width="5"/>`;
    }
    if (theme === 'jurassic') {
      detail += `<path d="M127 250h106l12 191H115Z" fill="${dark}" fill-opacity=".65"/><path d="M180 250v191m-47-156h31v37h-33m64-37h31v37h-31" stroke="${trim}" stroke-width="2"/><path d="m111 261 17-11m121 11-17-11" stroke="${trim}" stroke-width="4"/>`;
      if (outfit === 1) detail += `<rect x="136" y="350" width="30" height="45" rx="3" fill="${light}"/><path d="m142 363 16 0m-16 8h16" stroke="${dark}" stroke-width="2"/>`;
      if (accessory === 1) ornament = `<path d="M151 241q29 42 58 0" stroke="${trim}" stroke-width="2"/><path d="m180 272-12 13 5 20 16 3 10-15-8-19Z" fill="#d4a047" stroke="#f2d38b" stroke-width="2"/><path d="m179 282 5 7-4 6m4-6 5-1" stroke="#80633d" stroke-width="2"/>`;
      if (accessory === 2) ornament = `<rect x="226" y="243" width="27" height="47" rx="5" fill="#314c3c" stroke="${trim}" stroke-width="2"/><path d="M246 244v-24m-13 35h14m-14 6h14m-14 6h14" stroke="${trim}" stroke-width="2"/><circle cx="246" cy="280" r="3" fill="#d7c787"/>`;
    }
    if (theme === 'museum') {
      detail += `<path d="M143 217L180 244 217 217M118 359H155M206 359H244" stroke="${trim}" stroke-width="3"/>`;
      if (accessory === 1) ornament = `<circle cx="231" cy="282" r="18" fill="${dark}" stroke="${trim}" stroke-width="2"/><path d="m220 278 11-8 11 8m-22 2h22m-20 12h18m-16-10v8m7-8v8m7-8v8" stroke="${trim}" stroke-width="2"/>`;
      if (accessory === 2) ornament = `<circle cx="232" cy="278" r="17" fill="#abcac055" stroke="${trim}" stroke-width="4"/><path d="m220 291-15 22" stroke="${trim}" stroke-width="6" stroke-linecap="round"/>`;
    }
    if (theme === 'extreme') {
      if (outfit === 1) detail = `<path d="M148 211q32 22 64 0l8 28q-40 27-80 0Z" fill="${dark}"/><path d="M180 239v221M106 274l33 86m115-86-33 86" stroke="${dark}" stroke-width="5"/><path d="M129 266h102l-18 67h-66Z" fill="${dark}" fill-opacity=".55"/><path d="M147 333h66m-59 13h52m-112 52 25 7m147-7-25 7" stroke="${light}" stroke-width="3"/><path d="M169 260h22l-11 17Z" fill="${trim}"/>`;
      else detail += `<path d="m126 239 13 141m95-141-13 141m-82-41h82" stroke="#3d5b68" stroke-width="9"/><rect x="169" y="330" width="22" height="16" rx="3" fill="${trim}"/><path d="m91 273 26 8m152-8-26 8" stroke="${light}" stroke-width="8"/>`;
      if (accessory === 1) ornament = `<rect x="219" y="279" width="30" height="36" rx="6" fill="#355e70" stroke="${trim}" stroke-width="2"/><rect x="225" y="285" width="18" height="15" rx="2" fill="#a8d6d3"/><path d="M227 292h14" stroke="#497887" stroke-width="2"/>`;
      if (accessory === 2) ornament = `<path d="M228 259v24q0 17 16 17t16-17v-24q0-12-16-12t-16 12Z" stroke="#dacba6" stroke-width="5"/><path d="m228 258 4 32" stroke="#7f9fa5" stroke-width="4"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 460" fill="none"><defs><linearGradient id="${id}" x1="80" y1="220" x2="270" y2="460" gradientUnits="userSpaceOnUse"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>${body}${detail}${ornament}</svg>`;
}

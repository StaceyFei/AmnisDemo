// Original wardrobe art for a local live-face composite, not generative redraw.
import { expansionCostume } from './expansion-costume.js';
export function playerCostume(theme, outfit = 0, appearance = 0, accessory = 0, includeFaceAccessory = true) {
  const expanded = expansionCostume(theme, outfit, appearance, accessory);
  if (expanded) return expanded;
  const styles = {
    qing: [['#ceded5','#819e95','#c3ad78'],['#ddb3b4','#9f666c','#d5b587'],['#adb4c8','#65718d','#c4b493']],
    baker: [['#a39277','#504f43','#c9b388'],['#5b6570','#263643','#d3bd91'],['#94a795','#506a63','#cbbd96']],
    palace: [['#b5b49c','#626e59','#b9a375'],['#948c70','#424f40','#b9a06a'],['#c0c7bd','#6a7e78','#c6b88f']],
    shanhai: [['#b9d5be','#568e7e','#c9b785'],['#e0e8dd','#799d9b','#c9d1a3'],['#d1a28d','#965e56','#d2bc88']],
    apocalypse: [['#a1a38b','#566553','#b4a079'],['#a69b84','#635f50','#c2ad80'],['#879a96','#354c4e','#b2a582']],
    space: [['#b8d0d9','#4c738a','#96dadd'],['#e0e8e1','#8daab6','#77cbd4'],['#91b2bb','#34556c','#a1dee0']],
  };
  const [light, dark, trim] = (styles[theme] || styles.qing)[outfit] || styles.qing[0];
  const id = `wardrobe-${theme}-${outfit}`;
  const western = theme === 'baker';
  if (theme === 'space') return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 460" fill="none">
    <defs><linearGradient id="${id}" x1="90" y1="210" x2="270" y2="450" gradientUnits="userSpaceOnUse"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
    <path d="M156 180v42q23 19 48 0v-42" fill="#ddbea5"/><path d="M153 211q-58 1-74 41L31 460h298l-48-208q-16-40-74-41Z" fill="url(#${id})"/>
    <path d="M147 206q33 15 66 0l8 24q-41 22-82 0Z" fill="${dark}" stroke="${trim}" stroke-width="3"/><path d="M153 220q27 8 54 0" stroke="${light}" stroke-width="5"/>
    <path d="M99 256 79 460m182-204 20 204M180 243v217" stroke="${dark}" stroke-width="6"/>
    <path d="${appearance===1?'M118 265h124v146H118Z':appearance===2?'M123 265h114l-11 136h-92Z':'M130 270h100v124H130Z'}" fill="${dark}" stroke="${trim}" stroke-width="2"/>
    <rect x="145" y="286" width="70" height="33" rx="5" fill="#294656"/><path d="M154 297h35m-35 11h50" stroke="${trim}" stroke-width="2"/>
    <path d="M145 344h70m-70 12h70M117 427h126m-150-141-29 5m203-5 29 5" stroke="${trim}" stroke-width="4" stroke-opacity=".8"/>
    ${accessory===1?`<circle cx="235" cy="257" r="17" fill="${dark}" stroke="${trim}" stroke-width="2"/><path d="m235 245 4 8 9 2-8 5 2 9-7-6-7 6 2-9-8-5 9-2Z" fill="${trim}"/>`:accessory===2?`<rect x="91" y="244" width="28" height="49" rx="6" fill="#2e4d60" stroke="${trim}" stroke-width="2"/><path d="M98 255h14m-14 6h14m-14 6h14" stroke="${trim}" stroke-width="2"/><circle cx="105" cy="281" r="3" fill="#ade4dd"/>`:''}
  </svg>`;
  if (['apocalypse', 'palace'].includes(theme)) return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 460" fill="none">
    <defs><linearGradient id="${id}" x1="90" y1="210" x2="270" y2="450" gradientUnits="userSpaceOnUse"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
    <path d="M156 180v42q23 19 48 0v-42" fill="#ddbea5"/>
    <path d="M156 211q-51 2-68 30Q58 287 35 460h290q-23-173-53-219-17-28-68-30l-24 24Z" fill="url(#${id})"/>
    <path d="m155 214 25 21 25-21-5 90h-41Z" fill="#303d3a"/><path d="m150 210-19 21 38 54 11-49 12 49 38-54-20-21" fill="${dark}"/>
    <path d="M180 285v175m-70-175-13 175m153-175 13 175" stroke="${trim}" stroke-opacity=".55" stroke-width="2"/>
    <path d="m120 296 35-3v48h-43Zm83-3 36 3 8 45h-44Z" fill="${dark}" stroke="${trim}" stroke-width="2"/><path d="M117 308h35m54 0h35" stroke="${light}" stroke-width="2"/>
    ${appearance===1?`<path d="m143 222 79 111" stroke="#303d39" stroke-width="17"/><path d="m143 222 79 111" stroke="${trim}" stroke-width="2"/>`:appearance===2?`<path d="M128 247h104l16 153H112Z" fill="${dark}" stroke="${trim}" stroke-width="2"/><path d="M127 286h105m-99 34h94m-44-63v133" stroke="${light}" stroke-opacity=".5" stroke-width="4"/>`:''}
    ${theme==='palace'?(accessory===1?`<path d="M152 241q28 46 56 0" stroke="${trim}" stroke-width="2"/><circle cx="180" cy="278" r="17" fill="#3c5042" stroke="${trim}" stroke-width="3"/><path d="m180 266-5 17 5-3 5 3Z" fill="#d6c28b"/>`:accessory===2?`<path d="M228 259v24q0 20 20 20t20-20v-24q0-14-20-14t-20 14Z" stroke="#c2bda1" stroke-width="5"/><path d="m228 258 4 34" stroke="${trim}" stroke-width="4"/>`:''):accessory===1?`<path d="M152 240q28 50 56 0" stroke="#c3c4b4" stroke-width="2"/><rect x="169" y="270" width="13" height="23" rx="3" fill="#a9b5b0"/><rect x="184" y="276" width="13" height="23" rx="3" fill="#c2c8ba"/>`:accessory===2?`<path d="M232 248v-35" stroke="#283c3e" stroke-width="5"/><rect x="218" y="241" width="32" height="55" rx="5" fill="#293c3d" stroke="${trim}" stroke-width="2"/><path d="M225 252h18m-18 7h18m-18 7h18" stroke="#819387" stroke-width="2"/><circle cx="241" cy="283" r="3" fill="#c4ac76"/>`:''}
  </svg>`;
  const ornament = accessory === 1
    ? (western ? `<path d="M148 307q38 70 70 4" stroke="${trim}" stroke-width="3"/><circle cx="217" cy="311" r="9" fill="${trim}"/>` : `<path d="M144 246q36 49 72 0" stroke="${trim}" stroke-width="3"/><path d="m180 281-10 15 10 17 10-17Z" fill="${theme==='palace'?'#aa935f':'#e0ecdd'}" stroke="${trim}" stroke-width="2"/>`)
    : accessory === 2 ? (western
      ? includeFaceAccessory ? `<g data-accessory="glasses" stroke="#bba578" stroke-width="2" stroke-linecap="round"><circle cx="157" cy="120" r="16"/><circle cx="203" cy="120" r="16"/><path d="M173 119q7-5 14 0m-46-2-9-4m87 4 9-4"/></g>` : ''
      : theme==='shanhai'?`<path d="m238 265-8 30m-3-2 10 3m-8 0-4 36m8-34 1 36m-4-22 12 19" stroke="${trim}" stroke-width="2" stroke-linecap="round"/><circle cx="239" cy="262" r="4" fill="#d2e6c2"/>`:`<g transform="translate(231 282)"><path d="M0-13 5-5 13 0 5 5 0 13-5 5-13 0-5-5Z" fill="#d5a3a1" stroke="${trim}" stroke-width="2"/><circle r="4" fill="${trim}"/></g>`) : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 460" fill="none">
    <defs><linearGradient id="${id}" x1="94" y1="210" x2="274" y2="450" gradientUnits="userSpaceOnUse"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
    <path d="M156 180v42q23 19 48 0v-42" fill="#ddbea5"/>
    <path d="${appearance===1?'M157 211q-60 0-83 39Q45 314 27 460h306q-18-146-47-210-23-39-82-39l-24 24Z':appearance===2?'M157 211q-51 6-67 34L54 460h252l-36-215q-16-29-66-34l-24 24Z':'M157 211q-51 6-67 34Q53 294 33 460h294q-20-165-57-215-16-29-66-34l-24 24Z'}" fill="url(#${id})"/>
    <path d="M111 260 99 452m150-192 12 192M129 311l-6 140m109-140 5 140" stroke="${light}" stroke-opacity=".36" stroke-width="2"/>
    ${western ? `<path d="m151 214 29 23 30-23 4 68h-65Z" fill="#ede5d4"/><path d="m180 235-10 25 10 57 10-57Z" fill="${dark}"/><path d="m151 213-29 18 28 63 20-33m41-48 29 18-28 63-22-33" fill="${dark}"/><path d="M180 317v143m-64-116h36m55 0h38" stroke="${trim}" stroke-width="2"/>` : `<path d="m151 209 29 26 30-26 9 15-39 38-40-38Z" fill="${light}"/><path d="m153 215 27 30 33-30M180 261v199" stroke="${trim}" stroke-width="3"/><path d="M111 281q11-16 24-4m-13-2q-5 19 9 23m98-17q-11-16-24-4m13-2q5 19-9 23" stroke="${trim}" stroke-width="2"/><path d="M120 366q18-17 31-4m-18-1q-4 19 11 26m96-21q-18-17-31-4m18-1q4 19-11 26" stroke="${trim}" stroke-opacity=".6" stroke-width="2"/>`}
    ${appearance===1?`<path d="M145 211v40h70v-40m-35 41v208" stroke="${trim}" stroke-width="4"/>`:appearance===2?`<path d="m143 219 69 108M101 374h159" stroke="${dark}" stroke-width="16"/><path d="m143 219 69 108M101 374h159" stroke="${trim}" stroke-width="2"/>`:''}
    ${ornament}
  </svg>`;
}

// Eye anchors come from the same crop and mirror transform as the live face.
export function paintPlayerGlasses(ctx, eyeA, eyeB) {
  const [left, right] = eyeA.x < eyeB.x ? [eyeA, eyeB] : [eyeB, eyeA];
  const distance = Math.hypot(right.x - left.x, right.y - left.y);
  if (!Number.isFinite(distance) || distance < 1) return;
  ctx.save();
  ctx.translate((left.x + right.x) / 2, (left.y + right.y) / 2);
  ctx.rotate(Math.atan2(right.y - left.y, right.x - left.x));
  ctx.scale(distance, distance);
  ctx.strokeStyle = '#bba578'; ctx.lineWidth = .043; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-.5, 0, .35, 0, Math.PI * 2);
  ctx.moveTo(.85, 0); ctx.arc(.5, 0, .35, 0, Math.PI * 2);
  ctx.moveTo(-.15, -.02); ctx.quadraticCurveTo(0, -.13, .15, -.02);
  ctx.moveTo(-.85, -.06); ctx.lineTo(-1.04, -.15);
  ctx.moveTo(.85, -.06); ctx.lineTo(1.04, -.15);
  ctx.stroke(); ctx.restore();
}

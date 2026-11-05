export function expansionBack(theme) {
  if (!['fantasy', 'extreme', 'fairytale'].includes(theme)) return null;
  const fantasy = theme !== 'extreme';
  return `<div class="follow-player" aria-hidden="true"><div class="player-ground-shadow"></div><div class="player-back-body"><svg viewBox="0 0 180 350" fill="none" role="img" aria-label="${theme==='fairytale'?'童话玩家斗篷背影示意':fantasy?'中土玩家斗篷背影示意':'极限运动玩家背影示意'}">
    <defs><linearGradient id="${theme}-back-fabric" x1="40" y1="95" x2="135" y2="250" gradientUnits="userSpaceOnUse"><stop stop-color="var(--player-cloth-light)"/><stop offset="1" stop-color="var(--player-cloth-dark)"/></linearGradient></defs>
    <g class="player-leg player-leg-left"><path d="m60 217 28 2-5 109H62Z" fill="${fantasy?'#42584a':'#476f80'}"/><path d="m60 319-7 21h34v-21Z" fill="#2f4249"/></g>
    <g class="player-leg player-leg-right"><path d="m94 219 27-2-2 111H99Z" fill="${fantasy?'#42584a':'#476f80'}"/><path d="M98 319v21h32l-9-21Z" fill="#2f4249"/></g>
    ${fantasy?`<path d="M146 74v236" stroke="#937d57" stroke-width="5"/><path d="m146 65-9 16 9 11 9-11Z" fill="#a7d6c8" stroke="#c4b784" stroke-width="2"/>`:''}
    <g class="player-arm player-arm-left"><path d="M58 85q-28 11-31 52l-7 46 26 6 24-83Z" fill="url(#${theme}-back-fabric)"/><path d="m22 182-1 21q9 14 20 2l6-18Z" fill="${fantasy?'#c1a181':'#456775'}"/></g>
    <g class="player-arm player-arm-right"><path d="M122 85q28 11 31 52l7 46-26 6-24-83Z" fill="url(#${theme}-back-fabric)"/><path d="m134 187 5 18q11 12 20-2l-1-21Z" fill="${fantasy?'#c1a181':'#456775'}"/></g>
    <path d="M75 63h29v27H75Z" fill="#c1a181"/><path d="${fantasy?'M57 85q33-17 66 0l16 214q-48 26-99 0Z':'M57 85q33-17 66 0l9 147H48Z'}" fill="url(#${theme}-back-fabric)"/>
    ${fantasy?`<path d="m69 100-15 183m57-183 16 183M44 293q46 20 91 0" stroke="var(--player-trim)" stroke-width="2"/><path d="M68 45q0-29 22-29t24 29l-8 36H75Z" fill="#4c5550"/><path d="M69 79q21-11 44 0l13 34q-35 14-74 0Z" fill="var(--player-cloth-dark)" stroke="var(--player-trim)" stroke-width="2"/>`:`<path d="M65 89v132m51-132v132m-50-35h50m-61 39h70" stroke="#355868" stroke-width="8"/><rect x="70" y="100" width="41" height="85" rx="11" fill="#718fa0" stroke="#d0c2a3" stroke-width="2"/><path d="M77 117h27m-27 11h27" stroke="#a5c4c5" stroke-width="3"/><path d="M64 43q0-28 26-28t27 28l-6 25H70Z" fill="#d3dfe0" stroke="#577c8d" stroke-width="3"/><path d="M69 50h43" stroke="#89b9c6" stroke-width="8"/>`}
  </svg></div></div>`;
}

export function expansionNpcGear(theme, light, dark, trim) {
  if (theme === 'fairytale') return `<path d="M67 205Q6 109 7 193q-1 80 61 51m106-39q60-96 60-12 1 80-61 51" fill="${light}" fill-opacity=".28" stroke="${trim}" stroke-width="1.5"/><path d="M95 304q27 14 53 0m-56 16q29 12 59 0" stroke="${trim}" stroke-width="2"/><path d="m32 271 17 116" stroke="${trim}" stroke-width="3"/><path d="m30 250 5 10 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z" fill="#f4dfac" stroke="${trim}" stroke-width="1.5"/>`;
  if (theme === 'jurassic') return `<path d="M85 199h70l12 160H77Z" fill="${dark}" fill-opacity=".5"/><path d="M91 246h24v30H89m42-30h24l3 30h-27" stroke="${trim}" stroke-width="2"/><rect x="89" y="296" width="25" height="38" rx="3" fill="${light}"/><path d="M95 306h13m-13 7h13" stroke="${dark}" stroke-width="2"/><rect x="144" y="204" width="20" height="35" rx="4" fill="${dark}" stroke="${trim}" stroke-width="1.5"/><path d="M159 205v-16m-10 25h10m-10 6h10" stroke="${trim}" stroke-width="2"/>`;
  if (theme === 'wild') return `<path d="M98 202q22 31 44 0" stroke="${dark}" stroke-width="3"/><rect x="103" y="226" width="14" height="31" rx="4" fill="${dark}"/><rect x="126" y="226" width="14" height="31" rx="4" fill="${dark}"/><path d="M117 238h9" stroke="${dark}" stroke-width="7"/><path d="M91 267h24v46H86m49-46h24l5 46h-29" stroke="${trim}" stroke-width="2"/>`;
  if (theme === 'art') return `<path d="m108 188 13 16 16-16 8 12-23 27-23-27Z" fill="${trim}"/><path d="m120 217-9 47 15 22 10-46Z" fill="${trim}"/><path d="m85 302 14 6m37 31 13-4m-36-24 8 4" stroke="#a5c2a8" stroke-width="5" stroke-linecap="round"/><path d="m152 237-9 52" stroke="#c3a578" stroke-width="4"/><path d="M141 288v12" stroke="${dark}" stroke-width="5"/>`;
  if (theme === 'extreme') return `<path d="M94 196v128m53-128v128m-53-33h53m-68 70h90" stroke="${dark}" stroke-width="8"/><rect x="110" y="283" width="23" height="16" rx="3" fill="${trim}"/><path d="m66 242 22 6m89-6-22 6" stroke="${light}" stroke-width="7"/>`;
  if (theme === 'fantasy') return `<path d="M32 154v371" stroke="#927d58" stroke-width="5"/><path d="m32 143-11 23 11 20 11-20Z" fill="#a6d4c5" stroke="${trim}" stroke-width="2"/><circle cx="151" cy="208" r="11" fill="${dark}" stroke="${trim}" stroke-width="2"/><path d="m151 199 7 9-7 9-7-9Z" fill="${trim}"/>`;
  return '';
}

export function expansionNpcHead(theme, dark, trim) {
  if (theme === 'fairytale') return `<path d="m151 57 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#f5dfab" stroke="${trim}" stroke-width="1"/>`;
  if (theme === 'extreme') return `<path d="M76 76q1-32 46-34 42 4 44 34l-9 5q-34-12-74 0Z" fill="#92adbd" stroke="${dark}" stroke-width="2"/><path d="M81 71h80" stroke="${trim}" stroke-width="10"/><path d="M95 65h20v12H95Zm35 0h20v12h-20Z" fill="#a8d3d4" stroke="${dark}" stroke-width="2"/>`;
  if (theme === 'fantasy') return `<path d="m78 123-14-14 8 28m93-14 14-14-8 28" fill="#deb89f" stroke="#b8957b" stroke-width="1"/>`;
  if (theme === 'wild') return `<g fill="#3d3830"><circle cx="86" cy="59" r="13"/><circle cx="103" cy="47" r="13"/><circle cx="125" cy="46" r="14"/><circle cx="147" cy="52" r="13"/><circle cx="162" cy="64" r="12"/></g>`;
  return '';
}

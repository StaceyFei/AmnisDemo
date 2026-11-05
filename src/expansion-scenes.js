import { jurassicScene } from './jurassic-scene.js';
import { fairytaleScene } from './fairytale-scene.js';
const wrap = (theme, scene, name, art) => `<div class="drawn-world world-${theme} illustrated-theme" data-illustrated-scene="${scene}" aria-label="${name}原创场景插画"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">${art}</svg></div>`;
const sky = (id, top, bottom) => `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><path d="M0 0h960v600H0Z" fill="url(#${id})"/>`;
const acacia = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})"><path d="m0 0 9-91 22-34m-23 43-28-25m28 24 33-30" stroke="#4f503a" stroke-width="9"/><path d="M-75-119q15-34 71-28 27-27 70 0 34-1 44 24-70 30-185 4Z" fill="#626844"/></g>`;
const dragon = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})" fill="#365a52" stroke="#29443f" stroke-width="2"><path d="M-18 4q-20-33-77-48l15 34 29 6-13 21 41-7Zm15 0q28-39 86-53l-17 34-30 5 15 19-42-1Z"/><path d="M-23 10q-13 24-1 36l14 3 20-26 18-4 17-12-8-10-20 3L1 14-9 3Z"/><path d="M-22 37q-31 49-76 9 46 59 79-1Z"/><path d="m26-1 6-12 6 10m-8 20 6 9m-49 13 8 18m-12-18-11 17" stroke="#ccb688" stroke-width="3"/><circle cx="34" cy="6" r="2" fill="#dac48e"/></g>`;
const canopy = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-55 0q55-54 110 0l-15 20q-40-26-80 0Z" fill="#d89169" stroke="#f2d5a2" stroke-width="3"/><path d="m-45 15 39 62m51-62L6 77m-30-65 21 65m27-65L3 77" stroke="#4c6972" stroke-width="1.4"/><path d="M-6 76h12v13H-6Z" fill="#334b57"/></g>`;
const paradoxStairs = (x, y, angle, count = 10) => `<g transform="translate(${x} ${y}) rotate(${angle})" stroke="#5b6260" stroke-width="1.5">${Array.from({length:count},(_,i)=>`<g transform="translate(${i*19} ${-i*11})"><path d="m0 0 49 23 19-11-49-23Z" fill="#deded3"/><path d="m0 0 49 23v12L0 12Z" fill="#9a9e94"/><path d="m49 23 19-11v12L49 35Z" fill="#717a75"/></g>`).join('')}</g>`;

export function expansionScene(theme, scene = 0) {
  if (theme === 'jurassic') return jurassicScene(scene);
  if (theme === 'fairytale') return fairytaleScene(scene);
  if (theme === 'wild') {
    if (scene === 2) return wrap(theme, scene, '昆仑山脉', `
      ${sky('kunlun-sky', '#80b3c2', '#e1e8dc')}
      <path d="m0 366 132-190 153 160 166-259 163 254 135-214 211 243v240H0Z" fill="#79969c"/>
      <path d="m52 290 80-114 101 106-60-8-34 32-34-31Zm265-28L451 77l112 175-56-10-46-41-25 43-38-19-39 35Zm348-29 84-116 123 148-60-17-63-35-29 23Z" fill="#e9eee3"/>
      <path d="M0 439 210 291l153 122 229-143 127 164 241-151v317H0Z" fill="#a8b8b0"/>
      <path d="M259 466q102-49 237-43t182 68-182 59-248-12Z" fill="#7db7b3"/><path d="M300 491q172-40 322 2m-248 26h180" stroke="#c4dbce" stroke-width="4" opacity=".65"/>
      <path d="M0 517q158-68 264-17t199 50 231-36 266-21v107H0Z" fill="#929b7f"/>
      <path d="M226 600q79-65-9-97t56-44" stroke="#c4c4a8" stroke-width="24"/><path d="M47 526h38l-17 17H33Zm718-14h47l15 21h-55Z" fill="#7b8b7d"/>
      <g transform="translate(625 478)" fill="#4c6258"><path d="M-41-7q-2-25 36-27 38-2 43 18l13 7 17-3 8 16-12 14-22-2-7 25H20l-2-25h-42l-5 25h-10l2-31-12-1Z"/><path d="m55-12-8-10-5 9m18 1 6-11 6 7" fill="none" stroke="#bdbda0" stroke-width="3"/><path d="m-39 15 3 13m22-13 1 13m17-13 1 13m18-13 2 13" stroke="#64786a" stroke-width="4"/></g>
      <g stroke="#b7b38a" stroke-width="2" opacity=".6"><path d="m90 567 3-15 6 13 6-8m695 12 4-17 6 15m92-27 4-16 5 13"/></g>
    `);
    const forest = scene === 1;
    return wrap(theme, scene, ['非洲大草原', '亚马逊雨林', '昆仑山脉'][scene], `
      ${sky('wild-sky', forest ? '#80afa3' : '#beac79', forest ? '#d7dec0' : '#f1d7a0')}
      ${forest ? `
        <path d="M0 298q85-105 177-28 96-113 172-20 90-101 184-25 93-98 183 27 155-102 244 33v315H0Z" fill="#407360"/>
        <path d="M0 379q74-69 190-45 111-77 190-36 128-37 192 17 206-57 388 24v261H0Z" fill="#28584c"/>
        <path d="M405 600q232-58 88-158-71-49 56-106 43-19 38-45-90 51-168 70-112 53 17 102 48 50-207 137Z" fill="#7faeab"/>
        <path d="M400 557q158-9 41-89m2-105 78-21" stroke="#d1d5b1" stroke-opacity=".5" stroke-width="4"/>
        ${[[-5, 99], [815, 70], [117, 176]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="m30 502 25-402 32-73 27-10m-58 180-26-76" stroke="#4a6450" stroke-width="32"/><path d="M-81 65q26-87 99-63Q63-57 116-6q100-13 141 69-100 69-338 2Z" fill="#3a765d"/><path d="M113 82q-39 71 3 118m-70-85q-29 40-3 102" stroke="#8bab6f" stroke-width="3"/></g>`).join('')}
        <path d="m284 492 92-26 41 6-42 23-74 13Z" fill="#a88255"/><path d="m298 492 72-15" stroke="#d0b388" stroke-width="2"/><path d="m534 403q20-14 33-1-23-4-33 1Z" fill="#c8a6a1"/>
        <path d="m699 229 15-12 20 8-15 6 13 18-26-15-18 6Z" fill="#bb6b55"/>
      ` : `
        <circle cx="705" cy="128" r="48" fill="#f4dfaa"/>
        <path d="M0 328q117-37 267-20t235-16 222 26 236-8v290H0Z" fill="#a2a16b"/><path d="M0 415q180-58 396-20t264-16 300 32v189H0Z" fill="#9a9161"/>
        <path d="M634 330q-150 58-27 97t-217 78q-110 40 16 95h167q-170-64 47-105 184-52 40-82-102-28 41-76Z" fill="#90a9a0"/>
        ${acacia(132, 374, 1.45)}${acacia(837, 379, .8)}
        <g transform="translate(435 390)" fill="#6c786d"><path d="M-54-10q-1-35 42-37 51-8 65 24l8 9 20 3 2 53-13 0-5-39-15 11-5 31H30l-3-35-41-1-9 36h-13l3-40-15-1-7 34h-13Z"/><ellipse cx="39" cy="-13" rx="18" ry="24" fill="#89917c"/><path d="M49 4q14 23 22 3" fill="none" stroke="#d3cdb0" stroke-width="3"/></g>
        <g transform="translate(645 351)" fill="#8c845c"><path d="M0 0h43l7-10 5-59 9-4 14 6-4 11-10 2-4 64-9 6-3 49h-5l-3-45H8L5 64H0Zm4 22-11 35H-12l8-39Z"/><path d="M9 4h24m23-34 4-12" stroke="#d1b789" stroke-width="5"/></g>
        <g stroke="#c2b27b" stroke-width="2" opacity=".6">${Array.from({length:22},(_,i)=>`<path d="m${i*47} ${475+i%4*27} 5-19 4 16 8-13"/>`).join('')}</g>
      `}
    `);
  }
  if (theme === 'fantasy') return wrap(theme, scene, ['白石王城', '精灵森林', '龙眠山谷'][scene], `
    ${sky('fantasy-sky', scene === 1 ? '#3b7066' : '#a0afa6', scene === 1 ? '#9eb698' : '#e1be94')}
    <path d="m0 330 116-178 170 140 145-174 106 207 168-209 145 179 110-117v422H0Z" fill="#6c8f7d"/>
    <path d="M0 442q143-108 263-46t206-20 242 4 249-10v230H0Z" fill="#608b6c"/>
    <path d="M0 568 417 401h186l357 177v22H0Z" fill="#8d9d75"/>
    ${scene === 1 ? `
      ${[10, 178, 760, 900].map((x,i)=>`<g transform="translate(${x} ${i%2*43})"><path d="m-30 600 31-404-55-100m51 176 62-134" stroke="#385e48" stroke-width="34"/><ellipse cx="0" cy="82" rx="171" ry="121" fill="#44765a"/><path d="M-20 232h25v43h-25Z" fill="#e9cb7e"/><circle cx="-7" cy="253" r="27" fill="#edd992" opacity=".14"/></g>`).join('')}
      <path d="M353 600q-97-99 111-171t66-96" stroke="#a4cbbb" stroke-width="38"/><path d="M312 421q177-100 344 0" stroke="#b9c2a6" stroke-width="13"/><path d="M359 386v66m254-66v66" stroke="#bcc5a8" stroke-width="7"/>
      <g fill="#d9d7a0">${Array.from({length:18},(_,i)=>`<circle cx="${(i*97+29)%960}" cy="${280+i%5*41}" r="2"/>`).join('')}</g>
    ` : `
      <g fill="${scene === 2 ? '#7c8576' : '#c3c6ad'}" stroke="#7e9382" stroke-width="3"><path d="M122 171h71v224h-71Zm108 83h183v143H230Zm201-109h72v252h-72Z"/><path d="M111 171 157 113l47 58Zm310-26 46-64 46 64ZM263 254h15v-19h21v19h23v-19h21v19h23v-19h21v19"/><path d="M185 320h60v77h-60Zm204 0h54v77h-54Z"/></g>
      <path d="M129 238h14v25h-14Zm39 0h14v25h-14Zm274-33h14v27h-14Zm28 0h14v27h-14Zm-168 103h23v28h-23Z" fill="#55766a"/>
      <path d="M286 397v-29q29-31 58 0v29Z" fill="#38594e"/>
      ${dragon(scene === 2 ? 636 : 706, scene === 2 ? 352 : 159, scene === 2 ? 1.6 : 1.05)}
      ${scene === 2 ? `<path d="M619 482h102l-17-42h-70Z" fill="#c3b48b"/><path d="m649 465 22-13 19 13-19 12Z" stroke="#73b5a6" stroke-width="3"/>` : `<path d="M363 437q104-44 215-4" stroke="#c1c4a6" stroke-width="14"/><path d="M401 427v52m136-57v52" stroke="#a7b39c" stroke-width="8"/>`}
    `}
  `);
  if (theme === 'art') {
    const geometric = scene === 2, lilies = scene === 0;
    return wrap(theme, scene, ['睡莲花园', '向日葵画境', '无尽阶梯'][scene], `
      ${sky('paint-sky', geometric ? '#949b95' : lilies ? '#a7c2b1' : '#d9b24f', geometric ? '#ddddd0' : lilies ? '#d6d7b4' : '#edd484')}
      ${geometric ? `
        <path d="M0 0h165v600H0Zm705 0h255v600H705Z" fill="#b6bbb0"/><path d="M0 0h960v57L165 112 0 62Z" fill="#707a73"/>
        <path d="M166 109 704 56v393l-538 45Z" fill="#c7c9bc" stroke="#6b756e" stroke-width="2"/>
        <g fill="#707a73" stroke="#58645e" stroke-width="3">${[208,389,570].map(x=>`<path d="M${x} 272V184q42-85 83-5v82Z"/><path d="M${x+9} 421V339q34-61 66-5v81Z"/>`).join('')}</g>
        <path d="M178 289 704 245v34l-526 49Z" fill="#7e8980"/><path d="M171 287 704 241l25 17-533 49Z" fill="#e1e0d3"/>
        <path d="m80 448 368-33 391 94-194 91H0Z" fill="#9fa79d"/><path d="m70 455 393-19 328 75M170 486l-21 114m145-128 15 128m133-161 88 161m32-131 121 113" stroke="#cfd1c4" stroke-width="3"/>
        ${paradoxStairs(92,488,0,12)}
        ${paradoxStairs(643,429,-91,11)}
        ${paradoxStairs(262,154,147,8)}
        ${paradoxStairs(715,170,84,8)}
        <path d="m317 368 112 49 213-22-1 34-211 27-113-52Z" fill="#d7d9cb" stroke="#67736b" stroke-width="2"/>
        <path d="M150 66h25v201h-25Zm542-12h26v191h-26Z" fill="#d5d7c9"/>
        <g fill="#505d56"><g transform="translate(382 304)"><circle cy="-18" r="5"/><path d="m-4-11 9 1 3 15-5 10 4 8m-8-18-5 12m-1-22-6 7" stroke="#505d56" stroke-width="4" stroke-linecap="round"/></g><g transform="translate(647 224) rotate(90)"><circle cy="-18" r="5"/><path d="m-4-11 9 1 3 15-5 10 4 8m-8-18-5 12m-1-22-6 7" stroke="#505d56" stroke-width="4" stroke-linecap="round"/></g></g>
        <g stroke="#717b72" stroke-width="1" opacity=".25">${Array.from({length:30},(_,i)=>`<path d="m${i*33} 0-69 110m${i*33} 600 46-90"/>`).join('')}</g>
      ` : lilies ? `
        <path d="M0 288q126-34 243 6t200-3 288-2 229-5v314H0Z" fill="#719f96"/><path d="M0 365q217-38 450 4t510-15M0 476q279 32 459-9t501 21" stroke="#b0c2b0" stroke-width="20" stroke-opacity=".6"/>
        <path d="M83 278q419-182 795 0" stroke="#5c987d" stroke-width="17"/><path d="M83 306q419-182 795 0" stroke="#74aa8a" stroke-width="14"/><path d="M114 266v59m123-95v56m125-78v51m122-62v51m123-33v51m124-5v53m125 9v53" stroke="#6b9d82" stroke-width="8"/>
        <g fill="#68957e">${Array.from({length:16},(_,i)=>`<ellipse cx="${(i*149+40)%960}" cy="${380+i%5*36}" rx="24" ry="9"/><path d="m${(i*149+40)%960} ${373+i%5*36}-8-12 10 5 8-7 5 15Z" fill="${i%2?'#d2a5ad':'#e6d0bd'}"/>`).join('')}</g>
        <path d="M37 0q18 86-20 267m51-267q31 114 2 245m766-245q-49 150-12 257m45-257q-37 82-20 239" stroke="#94ac75" stroke-width="13" stroke-linecap="round"/>
      ` : `
        <path d="M0 396q168-86 391-22t569-26v252H0Z" fill="#bea056"/><path d="M213 600q201-117 176-194h97q23 92-77 194Z" fill="#e6cd78"/>
        ${Array.from({length:10},(_,i)=>{const x=i<5?i*72+16:604+(i-5)*80,y=380+i%3*39;return `<g transform="translate(${x} ${y})"><path d="M0 6v175m0-100-22-18m22 48 29-22" stroke="#7b8d58" stroke-width="7"/><g fill="#e7bb52" stroke="#d09b3d" stroke-width="2">${Array.from({length:10},(_,j)=>`<ellipse cy="-27" rx="12" ry="30" transform="rotate(${j*36})"/>`).join('')}</g><circle r="23" fill="#9b733d"/><circle r="15" fill="#b28745"/></g>`;}).join('')}
      `}
      ${geometric?'':`<g stroke="${lilies?'#d8ceba':'#f4db86'}" stroke-width="3" stroke-opacity=".35" stroke-linecap="round">${Array.from({length:68},(_,i)=>`<path d="m${(i*151+21)%960} ${(i*67+15)%600} 18-5"/>`).join('')}</g>`}
    `);
  }
  return wrap('extreme', scene, ['雪山滑雪场', '海岸冲浪湾', '峡谷滑翔谷'][scene], `
    ${sky('sports-sky', '#619bb5', '#d6e7de')}
    <path d="M0 215q161-50 255-10t263-20 250 2 192-7" stroke="#e3eee8" stroke-width="28" stroke-opacity=".7"/>
    ${scene === 1 ? `
      <defs><linearGradient id="surf-water" x2="0" y2="1"><stop stop-color="#479ea9"/><stop offset=".45" stop-color="#76c8c2"/><stop offset="1" stop-color="#b6e1cc"/></linearGradient></defs>
      <circle cx="681" cy="100" r="39" fill="#f7e3b5"/>
      <path d="M0 302q210-13 444 1t516-2v299H0Z" fill="url(#surf-water)"/>
      <path d="M0 433q133-13 241-117t243-76q112 20 153 100-81-67-166-43-49 14-65 55 111-49 207 22 90 66 347 61v165H0Z" fill="#5cb9b7"/>
      <path d="M237 316q135-113 247-76 106 21 153 100-75-57-151-48-58 7-80 60" stroke="#e8f2de" stroke-width="12" stroke-linecap="round"/>
      <path d="M0 450q167 16 298-35t202 23 460 1m-919 35q183 19 269-10" stroke="#c7e8d7" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <path d="M0 521q172-28 318 6t317-6 325 4v75H0Z" fill="#e3ce9f"/><path d="M0 519q164-28 321 5t316-5 323 3" stroke="#f3eed7" stroke-width="9"/>
      <g transform="translate(490 518) rotate(-21)"><path d="M0-60q23 23 21 66L0 65-21 6q-2-43 21-66Z" fill="#f1e1bd" stroke="#b69373" stroke-width="2"/><path d="M0-55v114" stroke="#c88774" stroke-width="10"/><path d="m-12 25 11 12 12-12" stroke="#6faba9" stroke-width="3"/></g>
      <g fill="#f1f6df">${Array.from({length:22},(_,i)=>`<circle cx="${267+i*15}" cy="${246+i%5*12}" r="${1+i%3*.5}"/>`).join('')}</g>
    ` : `
      <path d="m0 407 144-197 136 143 166-224 169 226 123-152 222 214v183H0Z" fill="#a6bec1"/>
      <path d="m55 335 89-125 91 96-66-18-34 34-32-6Zm258-32 133-174 105 140-63-11-29-23-26 31-55 1Zm367-32 58-68 84 98-57-22-21 8Z" fill="#eef2e7"/>
      ${scene === 0 ? `
        <path d="M0 472 397 283h209l354 179v138H0Z" fill="#e2ebe4"/><path d="M619 342q-244 75-203 146t-101 112" stroke="#b8d5d6" stroke-width="33"/><path d="M93 414 657 192" stroke="#577e8c" stroke-width="3"/>
        ${[224, 424, 624].map((x,i)=>`<path d="M${x} ${370-i*78}v100m-13-48h26" stroke="#7396a2" stroke-width="5"/><path d="M${x-15} ${370-i*78}h30v20h-30Z" fill="#a87866"/>`).join('')}
        ${canopy(764, 208, .65)}
      ` : `
        <path d="M0 600 195 369l92 77 163-89 91 101 93-77 130 37 196-42v224H0Z" fill="#6e9e88"/><path d="M380 600q174-38 101-108t31-60" stroke="#8fc3c0" stroke-width="24"/>
        <path d="M80 600 316 413l129 26-38 161Z" fill="#b6c2a4"/><path d="m262 488 147-25 65 21-131 40Z" fill="#d0cfad"/>
        ${canopy(354, 421, .9)}${canopy(683, 206, .55)}
      `}
    `}
  `);
}

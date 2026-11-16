import { jurassicScene } from './jurassic-scene.js';
import { fairytaleScene } from './fairytale-scene.js';
import { underwaterScene } from './underwater-scene.js';
import { racingScene } from './racing-scene.js';
import { themedScene } from './themed-scenes.js';
import { additionalScene } from './additional-scenes.js';
import { raphaelSchoolOfAthensSource } from './config/artwork-sources.js';
const wrap = (theme, scene, name, art) => `<div class="drawn-world world-${theme} illustrated-theme" data-illustrated-scene="${scene}" aria-label="${name}原创场景插画"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">${art}</svg></div>`;
const sky = (id, top, bottom) => `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><path d="M0 0h960v600H0Z" fill="url(#${id})"/>`;
const dragon = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})" fill="#365a52" stroke="#29443f" stroke-width="2"><path d="M-18 4q-20-33-77-48l15 34 29 6-13 21 41-7Zm15 0q28-39 86-53l-17 34-30 5 15 19-42-1Z"/><path d="M-23 10q-13 24-1 36l14 3 20-26 18-4 17-12-8-10-20 3L1 14-9 3Z"/><path d="M-22 37q-31 49-76 9 46 59 79-1Z"/><path d="m26-1 6-12 6 10m-8 20 6 9m-49 13 8 18m-12-18-11 17" stroke="#ccb688" stroke-width="3"/><circle cx="34" cy="6" r="2" fill="#dac48e"/></g>`;
const canopy = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-55 0q55-54 110 0l-15 20q-40-26-80 0Z" fill="#d89169" stroke="#f2d5a2" stroke-width="3"/><path d="m-45 15 39 62m51-62L6 77m-30-65 21 65m27-65L3 77" stroke="#4c6972" stroke-width="1.4"/><path d="M-6 76h12v13H-6Z" fill="#334b57"/></g>`;
const paradoxStairs = (x, y, angle, count = 10) => `<g transform="translate(${x} ${y}) rotate(${angle})" stroke="#5b6260" stroke-width="1.5">${Array.from({length:count},(_,i)=>`<g transform="translate(${i*19} ${-i*11})"><path d="m0 0 49 23 19-11-49-23Z" fill="#deded3"/><path d="m0 0 49 23v12L0 12Z" fill="#9a9e94"/><path d="m49 23 19-11v12L49 35Z" fill="#717a75"/></g>`).join('')}</g>`;

export function expansionScene(theme, scene = 0) {
  if (theme === 'jurassic') return jurassicScene(scene);
  if (theme === 'fairytale') return fairytaleScene(scene);
  if (theme === 'extreme' && scene === 1) return racingScene();
  if (theme === 'wild') {
    if (scene === 0) return jurassicScene(1, { theme, index: 0, name: '侏罗纪世界' });
    if (scene === 1) return wrap(theme, scene, '冰河冒险', `${sky('ice-age-sky', '#98bdcb', '#eff1df')}<path d="m0 350 155-237 160 198 230-241 190 231 130-160 95 169v290H0Z" fill="#b7d3dd"/><path d="m88 210 67-97 94 116-90-30Z" fill="#f4f4e8"/><path d="M0 398q235-57 475-15t485-6v223H0Z" fill="#e4eee8"/><path d="M70 444q370-41 820 20l-70 81H124Z" fill="#8fbdc6"/>${[360, 625].map((x, i) => `<g transform="translate(${x} ${392 + i * 34}) scale(${i ? .7 : 1})"><ellipse rx="75" ry="49" fill="#6b584a"/><path d="M-49 26v65m77-69v69" stroke="#6b584a" stroke-width="23"/><ellipse cx="65" cy="-6" rx="33" ry="40" fill="#75604f"/><path d="M82 14q27 63 3 84" stroke="#75604f" stroke-width="19"/><path d="M78 21q62 43 59-11" stroke="#f0e6cb" stroke-width="7"/><ellipse cx="70" cy="-18" rx="22" ry="28" fill="#594b40"/><circle cx="83" cy="-17" r="3" fill="#292e2a"/></g>`).join('')}`);
    return underwaterScene();
  }
  if (theme === 'space') {
    if (scene === 0) return additionalScene('space', 2);
    if (scene === 2) return themedScene('space');
    return wrap(theme, scene, '火星荒原', `${sky('mars-sky', '#d8a385', '#ecd3b1')}<path d="M0 290 100 260 230 295 360 245 520 280 720 235 960 275V600H0Z" fill="#a5654c"/><path d="M0 355 200 320 410 365 630 305 960 350V600H0Z" fill="#bb7654"/><path d="M0 440Q430 330 960 410V600H0Z" fill="#d0956a"/><rect x="563" y="324" width="134" height="94" rx="32" fill="#ddd6c6"/><rect x="578" y="352" width="27" height="53" rx="12" fill="#776251"/><path d="M630 324v-58" stroke="#706554" stroke-width="3"/><path d="M540 366h-58v35h58m166-35h58v35h-58" fill="#4b5154" stroke="#c8b7a1" stroke-width="3"/><path d="M731 423h83l15 30h-111Z" fill="#b7ae9b"/><circle cx="735" cy="460" r="14" fill="#4f433a"/><circle cx="800" cy="460" r="14" fill="#4f433a"/><path d="M790 480Q600 445 475 600m-28 0q141-168 321-109" stroke="#ad6a49" stroke-width="5"/>`);
  }
  if (theme === 'fantasy') return wrap(theme, scene, ['白石王城', '精灵森林', '龙栖谷地'][scene], `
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
    if (scene === 0) return wrap(theme, scene, '拉斐尔《雅典学院》原作', `
      <image href="${raphaelSchoolOfAthensSource}" width="960" height="600" preserveAspectRatio="xMidYMid slice"/>
    `);
    const geometric = scene === 2, lilies = scene === 1;
    return wrap(theme, scene, ['雅典学院', '睡莲花园', '无尽阶梯'][scene], `
      ${sky('paint-sky', geometric ? '#949b95' : lilies ? '#a7c2b1' : '#142657', geometric ? '#ddddd0' : lilies ? '#d6d7b4' : '#39658b')}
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
      ` : ''}
      ${geometric?'':`<g stroke="${lilies?'#d8ceba':'#8faebc'}" stroke-width="3" stroke-opacity=".35" stroke-linecap="round">${Array.from({length:68},(_,i)=>`<path d="m${(i*151+21)%960} ${(i*67+15)%600} 18-5"/>`).join('')}</g>`}
    `);
  }
  return wrap('extreme', scene, ['雪域速降', '浮空竞速', '海岸追风'][scene], `
    ${sky('sports-sky', '#619bb5', '#d6e7de')}
    <path d="M0 215q161-50 255-10t263-20 250 2 192-7" stroke="#e3eee8" stroke-width="28" stroke-opacity=".7"/>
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
  `);
}

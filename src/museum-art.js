// Original museum illustrations and living artworks share a warm stone palette.
const many = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
const frame = (x, y, w, h, content) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="#b59b66" stroke="#dfc894" stroke-width="3"/><rect x="7" y="7" width="${w - 14}" height="${h - 14}" fill="#5f6958" stroke="#6e603e" stroke-width="3"/>${content}</g>`;
const column = (x, h = 330) => `<g transform="translate(${x} 130)"><path d="M-27 0H27L20 ${h}H-20Z" fill="#c3b99f"/><path d="M-13 12V${h - 8}M0 12V${h - 8}M13 12V${h - 8}" stroke="#e4dac2" stroke-width="3"/><path d="M-33 0H33M-35 ${h}H35" stroke="#a2957b" stroke-width="13"/></g>`;
const portrait = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${frame(-42, -56, 84, 112, '<path d="M14 95Q20 58 42 55T70 95Z" fill="#4b473a"/><ellipse cx="42" cy="40" rx="16" ry="22" fill="#c4ad89"/><path d="M25 40Q18 12 43 15T59 43L51 25 31 28Z" fill="#443c30"/>')}</g>`;

export function museumScene(scene = 0) {
  const id = `museum-${scene}`;
  const defs = `<defs><linearGradient id="${id}-sky" x2="0" y2="1"><stop stop-color="${scene === 0 ? '#6c5a4f' : '#8e9e9b'}"/><stop offset="1" stop-color="#c7baa0"/></linearGradient><linearGradient id="${id}-floor" x2=".3" y2="1"><stop stop-color="#b5aa8a"/><stop offset="1" stop-color="#4d6259"/></linearGradient><radialGradient id="${id}-glow"><stop stop-color="#f4d9a4" stop-opacity=".25"/><stop offset="1" stop-color="#edc98a" stop-opacity="0"/></radialGradient></defs>`;
  let art = defs + `<path d="M0 0H960V600H0Z" fill="url(#${id}-sky)"/><path d="M0 0L293 122H678L960 0Z" fill="#d9ceb5"/><path d="M0 600L299 377H659L960 600Z" fill="url(#${id}-floor)"/>`;
  if (scene === 0) {
    art += '<path d="M0 0L294 122V377L0 600ZM960 0L676 122V377L960 600Z" fill="#845b50"/><path d="M294 122H676V377H294Z" fill="#78554a"/>';
    art += many(5, i => `<path d="M${i * 64} ${i * 27 + 29}L${960 - i * 64} ${i * 27 + 29}" stroke="#bda98b" stroke-width="3"/>`);
    art += '<path d="M0 250L294 263M960 250L676 263M0 397L294 345M960 397L676 345" stroke="#b49b78" stroke-width="5"/>';
    art += frame(421, 176, 118, 168, '<path d="M12 94L40 60 69 85 100 45V151H12Z" fill="#748273"/><path d="M22 151Q32 100 59 101T97 151Z" fill="#46493b"/><path d="M41 82Q29 47 57 47T76 86L70 102 47 102Z" fill="#433d30"/><ellipse cx="59" cy="76" rx="15" ry="21" fill="#ccb38a"/><path d="M48 136Q58 126 78 133M47 138L77 142" stroke="#cab08b" stroke-width="7" stroke-linecap="round"/>');
    art += portrait(143, 256, 1.6) + portrait(831, 238, 1.65) + portrait(346, 248, .66) + portrait(620, 248, .66);
    art += '<path d="M426 158H534" stroke="#ead3a4" stroke-width="5"/><path d="M427 165L389 355H571L532 165Z" fill="#f6e0a312"/>';
    art += many(10, i => `<path d="M${i * 110 - 90} 600L${313 + i * 34} 378" stroke="#75694f" stroke-width="2"/><path d="M${243 - i * 35} ${412 + i * 22}H${716 + i * 29}" stroke="#978971" stroke-width="2"/>`);
    art += '<path d="M351 409H609V424H351Z" fill="#785e46"/><path d="M375 424V449M585 424V449" stroke="#4d4d3d" stroke-width="7"/>';
    art += `<ellipse cx="480" cy="284" rx="180" ry="180" fill="url(#${id}-glow)"/>`;
  } else if (scene === 1) {
    art += '<path d="M0 110H960V409H0Z" fill="#b1a88f"/><path d="M0 117H960M0 329H960" stroke="#d5c6a7" stroke-width="7"/>';
    art += many(5, i => `<path d="M${i * 240} 30L480 111L${(i + 1) * 240} 30Z" fill="#acc2bd" stroke="#7f9690" stroke-width="4"/>`);
    art += column(94) + column(264, 269) + column(696, 269) + column(866);
    art += '<rect x="374" y="289" width="215" height="121" fill="#79796a"/><path d="M366 289H598M374 410H590" stroke="#b7ab8e" stroke-width="9"/>';
    art += '<path d="M409 274Q394 225 424 188L460 157H515L550 193Q577 239 545 275Z" fill="#aa8b78"/><path d="M422 250L437 181H528L545 250 519 239 505 185H464L449 240Z" fill="#b8a089"/><ellipse cx="484" cy="223" rx="31" ry="43" fill="#c5ac93"/><path d="M471 251L481 283 494 282 498 250" fill="#8d7b68"/><path d="M460 209h14m20 0h15m-30 25h14" stroke="#796d5a" stroke-width="3"/>';
    art += many(6, i => `<path d="M${424 + i * 6} 186L${412 + i * 6} 245M${531 + i * 4} 190L${546 + i * 3} 245" stroke="#827664" stroke-width="2"/>`);
    art += '<path d="M37 420H155V485H37ZM805 419H923V484H805Z" fill="#728079" stroke="#c3c5ab" stroke-width="3"/><path d="M52 431H140V463H52ZM820 431H908V463H820Z" fill="#9aaa99"/>';
    art += many(5, i => `<path d="M${316 + i * 37} 409L${210 + i * 130} 600" stroke="#c7c4ad" stroke-width="2"/>`);
  } else {
    art += '<path d="M0 0H960V98H0Z" fill="#687c7a"/>';
    art += many(7, i => `<path d="M0 ${i * 18}L480 94L960 ${i * 18}M${i * 151} 0L480 94" stroke="#abb6a6" stroke-width="3"/>`);
    art += '<path d="M0 126L302 183H656L960 126V500H0Z" fill="#a99e84"/><path d="M59 600L301 274H657L903 600Z" fill="#8c7c61"/><path d="M155 600L360 274M310 600L413 274M650 600L546 274M807 600L600 274" stroke="#c5b298" stroke-width="10"/>';
    art += many(5, row => many(8, col => {
      const s = .27 + row * .085, x = 322 + col * 44 + (col - 3.5) * row * 15, y = 291 + row * 51;
      return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-19 7L-25 76H25L19 7Z" fill="#847c68" stroke="#b3a48b" stroke-width="2"/><path d="M-15 76L-18 123M15 76L18 123M-19 13L-36 64M19 13L36 64" stroke="#847c68" stroke-width="12"/><ellipse cy="-12" rx="16" ry="23" fill="#b3a18a"/><path d="M-17-24H17V-33H-17Z" fill="#6f705f"/><path d="M-16 27H16M-17 42H17M-18 57H18M0 14V69" stroke="#b1a18a" stroke-width="2"/></g>`;
    }));
    art += '<path d="M0 534L149 488 340 600H0ZM960 534L811 488 620 600H960Z" fill="#bfb59c"/><path d="M0 500L140 456 384 600M960 500L820 456 576 600" stroke="#d2cbb3" stroke-width="7"/>';
    art += many(5, i => `<path d="M${i * 80} ${505 + i * 22}v40M${960 - i * 80} ${505 + i * 22}v40" stroke="#566d68" stroke-width="5"/>`);
  }
  return `<div class="drawn-world world-museum illustrated-theme" data-illustrated-scene="${scene}" aria-label="${['卢浮宫画廊', '大英博物馆埃及展厅', '秦始皇帝陵博物院陶俑展厅'][scene]}原创场景插画"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">${art}</svg></div>`;
}

export function museumNpc(scene = 0, closeup = false) {
  const id = `museum-npc-${scene}-${closeup ? 'face' : 'scene'}`;
  const colors = scene === 0 ? ['#dfc29a', '#a58d67', '#433d2d'] : scene === 1 ? ['#c6ac96', '#9c8673', '#796b5b'] : ['#b4a28b', '#8d806a', '#656957'];
  const [light, base, dark] = colors;
  let art = `<defs><linearGradient id="${id}-material"><stop stop-color="${light}"/><stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>`;
  if (scene === 0) {
    art += '<rect x="19" y="36" width="202" height="539" rx="3" fill="#ba9b61" stroke="#e1cc92" stroke-width="4"/><rect x="29" y="46" width="182" height="519" fill="#79856c" stroke="#756340" stroke-width="4"/><path d="M30 295L61 213 102 252 169 172 210 244V563H30Z" fill="#677965"/><path d="M29 411Q120 351 210 396V563H29Z" fill="#7b8261"/>';
    art += '<path d="M81 112Q52 140 67 280H179Q188 185 164 110Z" fill="#473b2a"/><path d="M89 220Q57 233 44 298L32 542H206L194 298Q177 231 151 220Z" fill="#484b36"/><path d="M62 306L41 444 83 450 97 323M177 304L194 431 161 455 147 321" fill="#9b7f53"/><path d="M87 233Q120 271 153 233M85 266Q120 294 155 266" stroke="#c0a77a" stroke-width="3"/><path d="M61 433Q100 409 156 437M86 446Q138 430 181 450" stroke="#d4b48c" stroke-width="19" stroke-linecap="round"/><path d="M117 432L137 437M127 445L149 447" stroke="#a48965" stroke-width="2"/>';
    art += '<path d="M100 187V223Q120 248 143 222V185" fill="#bd9d78"/>';
  } else if (scene === 1) {
    art += '<path d="M53 349H187V570H53Z" fill="#7b7d6a"/><path d="M42 350H198V372H42ZM40 566H200V587H40Z" fill="#a6a089"/>';
    art += `<path d="M103 197L88 220Q36 228 31 330L38 349H202L209 330Q204 228 151 220L138 197Z" fill="url(#${id}-material)"/><path d="M60 329Q115 319 178 332" stroke="#d0b59c" stroke-width="3"/>`;
    art += `<path d="M76 104L59 216 84 262 105 227 103 102H141L138 229 158 262 185 216 164 104 145 68H97Z" fill="url(#${id}-material)" stroke="${dark}" stroke-width="2"/>`;
    art += many(10, i => `<path d="M${74 + i * 3} ${112 + i * 10}h22M147 ${112 + i * 10}h${23 + i}" stroke="#746951" stroke-width="3"/>`);
    art += '<path d="M114 77Q105 66 117 58Q126 61 124 74L129 92H113Z" fill="#bca47e"/><path d="M113 190L108 228 120 255 132 229 129 190Z" fill="#8d7961"/><path d="M113 219H129M115 231H126" stroke="#c4aa8d" stroke-width="2"/>';
  } else {
    art += '<path d="M45 567H196V591H45Z" fill="#a39c82"/><path d="M78 395L75 552H102L114 402M127 402L141 552H168L160 394" fill="#7c7864"/><path d="M71 548L62 570H107L102 548M138 548L134 570H182L168 548" fill="#666b58"/>';
    art += `<path d="M96 195Q58 207 53 243L31 356 55 368 80 283 68 425Q120 442 178 425L165 283 189 368 212 356 189 243Q179 210 143 195Z" fill="url(#${id}-material)"/><path d="M71 235H175L182 354 68 354Z" fill="#757661" stroke="#b1a084" stroke-width="3"/>`;
    art += many(7, row => many(6, col => `<path d="M${75 + col * 16} ${246 + row * 14}h12v9h-12Z" stroke="#b7a68b" stroke-width="1.3"/>`));
    art += '<path d="M72 359H181M88 375L81 419M108 375L106 426M129 375L133 428M151 375L163 423" stroke="#b5a186" stroke-width="4"/><path d="M94 194L121 230 148 194" fill="#a69377"/><path d="M45 350L55 376 74 364M192 350L177 365 190 377" stroke="#b5a086" stroke-width="13" stroke-linecap="round"/>';
    art += '<path d="M77 109L80 74 95 62 118 71 145 59 161 77 164 109Z" fill="#7a7861"/><path d="M91 72L96 50 116 58 121 74M131 71L145 44 155 53 150 82" fill="#918167" stroke="#b5a086" stroke-width="2"/>';
  }
  art += `<path d="M82 116Q82 85 121 85Q160 85 161 115L156 159Q145 190 121 197Q96 190 87 159Z" fill="url(#${id}-material)"/>`;
  if (scene === 0) art += '<path d="M77 131Q67 96 88 82Q121 55 155 86Q173 110 164 138L149 103Q120 89 91 105Z" fill="#473b2a"/><path d="M84 90Q119 72 157 94" fill="none" stroke="#aea080" stroke-opacity=".3" stroke-width="3"/>';
  art += `<path d="M93 131Q101 126 111 131M132 131Q142 126 151 131" stroke="${dark}" stroke-width="2.5" stroke-linecap="round"/><g class="npc-eyes"><path d="M94 140Q103 135 112 140M131 140Q141 135 150 140" stroke="${dark}" stroke-width="3" stroke-linecap="round"/><circle cx="104" cy="140" r="2" fill="${dark}"/><circle cx="140" cy="140" r="2" fill="${dark}"/></g><path d="M121 141L118 156H125M109 171Q121 ${scene === 0 ? 177 : 173} 134 171" stroke="${dark}" stroke-width="1.7" stroke-linecap="round"/>`;
  if (scene === 2) art += '<path d="M106 164Q112 158 121 163Q129 158 138 164L133 169 121 166 111 170ZM112 179L115 204 128 209 135 180Z" fill="#686958"/>';
  if (scene > 0) art += '<path d="M145 115L137 123 142 137M91 162L100 168 97 180M146 294L134 302 141 315" stroke="#665f4c" stroke-opacity=".45" stroke-width="1.3"/>';
  return `<svg class="npc-art museum-npc-art" data-museum-character="${scene}" viewBox="${closeup ? '0 53 240 270' : '0 0 240 620'}" fill="none" aria-hidden="true">${art}</svg>`;
}

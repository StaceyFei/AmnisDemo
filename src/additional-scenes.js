// Original mock scenery for the two further destinations in each core world.
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const path = (d, fill, stroke = 'none', width = 1) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const ellipse = (x, y, rx, ry, fill) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const sky = (top, bottom) => `<defs><linearGradient id="extra-sky" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient><linearGradient id="extra-ground" x2="0" y2="1"><stop stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#071719" stop-opacity=".45"/></linearGradient></defs>${rect(0, 0, 960, 600, 'url(#extra-sky)')}`;
const stars = () => repeat(65, i => `<circle cx="${(i * 137 + 29) % 960}" cy="${(i * 73 + 19) % 330}" r="${i % 5 ? 1 : 1.8}" fill="#d0e7ec" opacity="${.25 + i % 4 * .18}"/>`);
const lamp = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${ellipse(0, -20, 29, 40, '#dfc28c22')}${path('M0 0V145M-14 145H14', 'none', '#273c39', 5)}${rect(-11, -31, 22, 31, '#f4cf88')}${path('M-16-32H16L9-45H-9ZM-14 0H14M0-45V-53', '#273c39', '#273c39', 3)}</g>`;
const mountains = (color, y = 290) => path(`M0 ${y + 55}L100 ${y - 30} 177 ${y + 5} 270 ${y - 115} 335 ${y - 65} 410 ${y - 150} 490 ${y - 28} 560 ${y - 65} 670 ${y - 130} 750 ${y - 30} 835 ${y - 95} 960 ${y + 15}V600H0Z`, color);
const roof = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${path('M-110 0Q-68-4-48-31H48Q68-4 110 0L99 12H-99Z', '#a58249', '#685f45', 2)}${path('M-99 2H99M-46-24H46', 'none', '#ddbc7d', 2)}</g>`;
const pavilion = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${rect(-67, 8, 134, 86, '#86514c')}${rect(-50, 22, 100, 62, '#394e49')}${repeat(4, i => rect(-61 + i * 38, 9, 7, 86, '#af6150'))}${roof(0, 0)}${path('M-80 97H80M-92 107H92', 'none', '#d6d8c5', 9)}</g>`;
const tree = (x, y, scale = 1, blossoms = false) => `<g transform="translate(${x} ${y}) scale(${scale})">${path('M0 0Q-18-86 6-155M-3-74L-48-113M2-104L52-149', 'none', '#566350', 9)}${repeat(10, i => ellipse(-64 + i % 5 * 29, -136 - Math.floor(i / 5) * 30 + i % 3 * 7, 30, 20, blossoms ? ['#e6b8b0', '#efd1bf', '#d7989e'][i % 3] : ['#536e57', '#6f8767', '#8f9f79'][i % 3]))}</g>`;

function london(scene) {
  let art = sky('#2c4144', '#a9b6a6') + ellipse(725, 108, 44, 44, '#e5d9b4');
  if (scene === 1) {
    art += repeat(6, i => rect(i * 180 - 30, 210 + i % 3 * 18, 150, 210, '#62726a'));
    art += path('M0 403H960V600H0Z', '#667570');
    art += rect(228, 160, 504, 282, '#795c4e') + rect(264, 110, 88, 332, '#967966');
    art += path('M252 110L308 55 364 110Z', '#344c47') + ellipse(308, 139, 20, 20, '#ded3ad') + path('M308 123V139L320 145', 'none', '#485449', 2);
    art += repeat(3, row => repeat(6, col => rect(385 + col * 51, 187 + row * 61, 26, 39, (row + col) % 3 ? '#c1ae7c' : '#344b47', 'rx="12"')));
    art += path('M433 442V359a48 48 0 0 1 96 0V442Z', '#c5b493') + path('M446 442V360a35 35 0 0 1 70 0V442Z', '#243d37');
    art += repeat(5, i => path(`M228 ${220 + i * 43}H732`, 'none', '#ad8e72', 2));
    art += path('M420 445L270 600H750L543 445Z', '#8c9583');
    art += repeat(8, i => path(`M${300 - i * 36} ${470 + i * 17}H${620 + i * 32}`, 'none', '#a4a997', 1));
    art += lamp(183, 306) + lamp(778, 306);
    art += repeat(12, i => path(`M${126 + i * 9} 458V382M${758 + i * 9} 458V382`, 'none', '#2d433d', 3));
  } else {
    art += rect(0, 306, 960, 294, '#3d5f61');
    art += repeat(7, i => rect(i * 91, 228 - i % 3 * 22, 79, 105 + i % 3 * 22, '#56655f'));
    art += path('M520 301V199H558V301M760 301V199H798V301M514 201L539 170 564 201M754 201L779 170 804 201', '#758580');
    art += path('M558 218Q661 292 760 218M558 286H760M558 301H760', 'none', '#a5aea0', 4);
    art += repeat(11, i => path(`M${570 + i * 17} 286V${240 + Math.sin(i / 10 * Math.PI) * 16}`, 'none', '#889e93', 2));
    art += path('M0 431L340 382 569 600H0Z', '#7e7157') + repeat(9, i => path(`M0 ${437 + i * 23}L${351 + i * 26} ${389 + i * 23}`, 'none', '#b1a181', 2));
    art += repeat(4, i => rect(65 + i * 78, 419 + i * 26, 13, 67, '#3c4b42'));
    art += path('M448 412H728L678 461H492Z', '#354a45') + rect(509, 378, 140, 32, '#b3ac8e') + rect(528, 359, 90, 22, '#6c7b6c');
    art += rect(645, 347, 17, 61, '#374c47') + ellipse(651, 332, 25, 9, '#b2bcad55');
    art += repeat(16, i => path(`M${370 + (i * 73) % 570} ${348 + i * 14}h${25 + i % 5 * 17}`, 'none', '#a4b8a455', 2));
    art += lamp(126, 274, 1.25) + path('M365 361V245L467 292M365 259L439 292', 'none', '#43564e', 5);
    art += '<ellipse cx="270" cy="506" rx="33" ry="11" fill="none" stroke="#c7b996" stroke-width="5"/>';
  }
  return art;
}

function tomb(scene) {
  let art = sky('#182b2e', '#526361');
  art += path('M0 0H960V600H0Z', '#17282b');
  if (scene === 1) {
    art += path('M0 0L400 160V340L0 600ZM960 0L560 160V340L960 600Z', '#3d4c48');
    art += path('M400 160H560V340H400Z', '#0d2025') + path('M0 600L400 340H560L960 600Z', '#58665b');
    art += repeat(6, i => {
      const s = 1 - i * .13;
      return `<g transform="translate(480 270) scale(${s}) translate(-480 -270)">${path('M145 535V67H815V535', 'none', '#71806b', 25)}${path('M154 535V77H806V535', 'none', '#8c8c67', 3)}</g>`;
    });
    art += path('M238 508L416 371 551 386 744 534 601 570 437 493 327 568Z', '#142629');
    art += path('M238 508L416 371 551 386M437 493L601 570', 'none', '#a09f76', 3);
    art += repeat(7, i => path(`M${i * 108} 600L${406 + i * 22} 340`, 'none', '#92957a', 2));
    art += path('M49 0L368 333 407 352 111 0Z', '#aed6cd22');
    art += repeat(3, i => `<g transform="translate(${92 + i * 36} ${211 + i * 43})">${ellipse(0, 0, 25, 25, '#667b69')}${repeat(8, j => path(`M${Math.cos(j * Math.PI / 4) * 18} ${Math.sin(j * Math.PI / 4) * 18}l${Math.cos(j * Math.PI / 4) * 17} ${Math.sin(j * Math.PI / 4) * 17}`, 'none', '#8b9173', 7))}${ellipse(0, 0, 8, 8, '#22383a')}</g>`);
    art += lamp(815, 410, .65);
  } else {
    art += path('M0 520L247 385H718L960 520V600H0Z', '#495950');
    art += repeat(4, i => {
      const x = 87 + i * 256;
      return rect(x, 58, 46, 450, '#566859') + rect(x - 12, 54, 70, 22, '#8b9070') + rect(x - 17, 489, 80, 24, '#798368') + repeat(8, j => path(`M${x + 8} ${112 + j * 44}l16-16 14 16-14 16Z`, 'none', '#92916b', 2));
    });
    art += path('M262 447H693L759 499H200Z', '#8b8e70') + path('M200 499H759V519H200Z', '#596956');
    art += rect(333, 334, 299, 111, '#526f61') + path('M315 335L354 299H608L653 335Z', '#8a9471');
    art += rect(355, 350, 255, 75, '#304d46') + repeat(5, i => path(`M${374 + i * 48} 365l14 13-14 14-14-14Zm0 24v21`, 'none', '#9a9e74', 3));
    art += path('M360 299Q370 260 395 294M573 299Q590 260 608 293', 'none', '#b6a87a', 7);
    art += repeat(2, i => `<g transform="translate(${223 + i * 514} 359)">${path('M-37 0H37L26 67H-26Z', '#6d8872', '#9a9f7c', 3)}${ellipse(0, 0, 37, 9, '#a2a67a')}${path('M-25 62L-32 103M25 62L32 103M-38 17Q-70-3-46-20M38 17Q70-3 46-20', 'none', '#889c78', 8)}</g>`);
    art += ellipse(483, 249, 145, 81, '#c3b8890c') + lamp(181, 352, .65) + lamp(791, 352, .65);
  }
  return art;
}

function immortal(scene) {
  let art = sky('#aaccca', '#f0debd') + ellipse(740, 117, 51, 51, '#f5e3bf');
  art += mountains('#8db4a4', 265) + mountains('#5a9388', 375);
  art += ellipse(247, 367, 340, 39, '#d8e4d3') + ellipse(770, 346, 295, 34, '#e6ead8');
  if (scene === 1) {
    art += path('M0 436Q220 336 393 413T960 390V600H0Z', '#789a77');
    art += path('M658 354Q532 441 430 448T290 600H602Q475 497 592 452T710 354Z', '#b4d9c1');
    art += path('M820 247Q813 319 777 382L811 384Q846 316 840 247Z', '#d6e8d4');
    art += pavilion(182, 321, .52) + tree(833, 475, 1.8, true) + tree(68, 442, 1.3, true);
    art += path('M0 600L272 463 318 476 226 600Z', '#c7c7a0');
    art += `<g transform="translate(529 437)">${ellipse(0, 0, 54, 27, '#f0ead4')}${path('M33 4Q42-39 48-62L61-62 60-3M-35 9L-42 65M-16 20L-12 71M27 13L26 66M42 8L46 58', 'none', '#ece9d2', 10)}${ellipse(58, -66, 22, 12, '#f5efd9')}${path('M44-67L34-84M66-73L72-89', 'none', '#f3ecd3', 6)}${path('M52-78L44-116M44-102L27-115M44-109L48-127M63-78L69-116M69-100L86-113M69-110L65-128', 'none', '#ccead1', 4)}${ellipse(70, -68, 2, 2, '#577771')}${path('M-48-6Q-67-30-68-12', 'none', '#ede9d2', 8)}</g>`;
    art += repeat(14, i => ellipse(75 + i * 62, 514 + i % 4 * 19, 5, 3, '#e9dcb2'));
  } else {
    art += path('M0 508L260 381H721L960 508V600H0Z', '#8bada0') + path('M211 486H749L860 600H94Z', '#d3ddc6');
    art += ellipse(480, 461, 193, 67, '#91bfb0') + ellipse(480, 461, 163, 51, '#c1dac0');
    art += `<ellipse cx="480" cy="461" rx="146" ry="43" fill="none" stroke="#f0eed2" stroke-width="3"/>`;
    art += path('M454 457H506V370H454Z', '#71968b') + path('M436 374H524L507 349H453Z', '#c9d2b4');
    art += path('M480 138L494 170 486 330H474L466 170Z', '#e0e5cf', '#628d87', 2) + path('M440 331Q480 307 520 331L515 343H445Z', '#8bac94') + rect(475, 343, 10, 24, '#c0aa6d');
    art += path('M416 256Q521 220 550 267T410 301', 'none', '#d6e9c288', 4);
    art += pavilion(205, 350, .55) + pavilion(770, 325, .45);
    art += repeat(9, i => rect(70 + i * 103, 459 + Math.abs(4 - i) * 13, 9, 43, '#e0e5cf')) + path('M0 538Q480 408 960 538', 'none', '#dce1c8', 7);
  }
  return art;
}

function imperial(scene) {
  let art = sky('#c2d1bf', '#f1dfbf');
  if (scene === 1) {
    art += path('M0 600L459 337H516L960 600Z', '#d1cab0');
    art += path('M0 156L457 310V443L0 581ZM960 139L515 310V443L960 577Z', '#a45c50');
    art += path('M0 145L459 303V324L0 173ZM960 126L515 303V324L960 155Z', '#b49b63');
    art += repeat(19, i => path(`M${i * 25} ${145 + i * 8.4}l-6 22M${960 - i * 25} ${127 + i * 9.3}l6 22`, 'none', '#dbc088', 2));
    art += rect(457, 309, 59, 133, '#bd8970') + path('M467 443V385a20 20 0 0 1 40 0V443Z', '#596e59');
    art += repeat(9, i => path(`M${i * 117} 600L${460 + i * 7} 442`, 'none', '#a3ac94', 1.5));
    art += repeat(7, i => path(`M${420 - i * 44} ${462 + i * 19}H${554 + i * 48}`, 'none', '#aaa992', 1.5));
    art += tree(39, 315, 1.9, true) + tree(862, 278, 1.2, true);
    art += `<g transform="translate(783 326)">${path('M0-58V-18', 'none', '#544f3b', 3)}${rect(-18, -18, 36, 46, '#c68a67', 'rx="12"')}${path('M-18-13H18M-18 23H18M0 29V48', 'none', '#e2c58c', 3)}</g>`;
    art += repeat(15, i => ellipse(120 + i * 48, 491 + i % 3 * 27, 4, 2, '#e6beb0'));
  } else {
    art += rect(0, 287, 960, 156, '#a9715c') + rect(0, 280, 960, 14, '#ad9a69');
    art += path('M0 430Q460 361 960 436V600H0Z', '#859275');
    art += ellipse(530, 488, 230, 73, '#a3c0a3') + path('M0 600Q214 452 315 422L347 442Q241 508 201 600Z', '#ded8b9');
    art += pavilion(642, 296, 1.08) + tree(153, 445, 1.7) + tree(857, 432, 1.3, true) + tree(16, 438, 1.4, true);
    art += path('M235 437L258 359 282 339 297 291 331 320 350 380 382 418 369 448Z', '#899580', '#607b68', 2);
    art += path('M260 391L283 371 305 388 288 416ZM311 341L324 367 315 383 303 366Z', '#506c5e');
    art += path('M350 493Q469 440 592 486', 'none', '#d9d5b6', 13) + path('M350 479Q469 419 592 471', 'none', '#d9d5b6', 4);
    art += repeat(7, i => path(`M${357 + i * 38} ${476 - Math.sin(i / 6 * Math.PI) * 29}v18`, 'none', '#ddd6b7', 4));
    art += repeat(11, i => ellipse(385 + i * 27, 514 + i % 3 * 9, 12, 4, '#658c72'));
  }
  return art;
}

function wasteland(scene) {
  let art = sky('#384d57', '#99a7a0');
  art += repeat(12, i => rect(i * 87 - 20, 214 - i % 4 * 31, 67, 252 + i % 4 * 31, '#5a6b6b'));
  if (scene === 1) {
    art += path('M0 600L429 348H535L960 600Z', '#536364');
    art += path('M0 92L366 263V486L0 600ZM960 60L608 251V485L960 600Z', '#657770');
    art += repeat(5, i => rect(24 + i * 64, 139 + i * 28, 39, 69, '#334e51') + rect(850 - i * 52, 137 + i * 25, 33, 69, '#334e51'));
    art += path('M0 360L361 363 357 391 0 410ZM960 334L614 356 609 381 960 374Z', '#8c8068');
    art += path('M0 444L302 419V498L0 568ZM960 424L654 407V494L960 565Z', '#314a4a');
    art += repeat(6, i => path(`M${35 + i * 45} ${438 - i * 3}l-9 68M${711 + i * 42} ${413 + i * 4}l4 93`, 'none', '#8a9c88', 2));
    art += rect(748, 450, 57, 20, '#c8b080');
    art += path('M415 449H559L595 486V529H406Z', '#7c8268') + rect(427, 461, 111, 31, '#344d50') + repeat(2, i => ellipse(435 + i * 120, 533, 15, 15, '#233c40'));
    art += path('M511 600L478 549 530 522 514 492', 'none', '#273d42', 4);
    art += repeat(9, i => ellipse(155 + i * 87, 557 + i % 3 * 12, 30, 4, '#a7b8aa44'));
    art += path('M58 93Q113 260 80 428M902 60Q834 263 871 435', 'none', '#56785d', 9);
  } else {
    art = sky('#1b2b32', '#52686b');
    art += path('M0 0H960L560 230H410Z', '#26383e');
    art += path('M0 68L413 231V347L0 480ZM960 44L558 231V347L960 477Z', '#52666a');
    art += repeat(8, i => path(`M0 ${96 + i * 44}L415 ${235 + i * 15}M960 ${89 + i * 44}L558 ${235 + i * 15}`, 'none', '#80938e33', 2));
    art += path('M412 354V271Q486 197 560 271V354Z', '#12252c');
    art += path('M414 267Q486 197 558 267', 'none', '#83928a', 8);
    art += path('M0 420L413 346H555L960 600H0Z', '#63736e');
    art += path('M548 350L688 600H960L579 345Z', '#1a2d33');
    art += path('M552 350L694 600M572 350L859 600', 'none', '#949887', 4);
    art += repeat(8, i => path(`M${558 + i * i * 2} ${365 + i * i * 4}l${29 + i * 13} 0`, 'none', '#5c655b', 5));
    art += path('M559 335V269Q563 251 584 252L960 149V509Z', '#596452', '#87917d', 3);
    art += path('M567 272L960 182V266L567 300Z', '#172c32');
    art += repeat(7, i => path(`M${578 + i * i * 8} ${269 - i * i * 2}v${26 + i * 9}`, 'none', '#8c9686', 5));
    art += path('M573 309L960 292M586 337L960 440', 'none', '#9b886d', 4);
    art += repeat(4, i => {
      const x = 37 + i * 112, top = 32 + i * 54, bottom = 523 - i * 52, width = 60 - i * 12;
      return rect(x, top, width, bottom - top, '#788477') + rect(x + width - 12, top, 12, bottom - top, '#3e5353')
        + ellipse(x + width / 2, top + 60, width, 38, '#e1bd7022') + rect(x + 8, top + 49, width - 16, 10, '#e4c184');
    });
    art += path('M83 454L234 419V435L83 474ZM94 473V509M215 440V468', '#3b5150', '#748378', 4);
    art += path('M0 561L419 348M300 600L463 348M0 486L588 479M0 534L621 536', 'none', '#344c4b', 2);
    art += ellipse(351, 535, 85, 8, '#9fae9f33') + ellipse(167, 579, 67, 6, '#b0b99e33');
    art += path('M406 562Q446 498 401 475T435 419', 'none', '#253b3c', 3);
    art += path('M481 301L489 273 497 301Z', '#b4d1cd55');
  }
  if (scene === 1) art += repeat(45, i => path(`M${(i * 79) % 960} ${(i * 53) % 600}l-5 20`, 'none', '#c3d2ca18', 1));
  return art;
}

function cosmos(scene) {
  let art = sky('#101f36', '#496274') + stars();
  if (scene === 1) {
    art += ellipse(702, 183, 124, 124, '#81a7b0') + ellipse(727, 162, 110, 120, '#27475d');
    art += `<ellipse cx="702" cy="183" rx="194" ry="33" transform="rotate(-22 702 183)" fill="none" stroke="#b7cdc8" stroke-width="9" opacity=".6"/>`;
    art += ellipse(260, 175, 30, 30, '#a8bcb1') + ellipse(272, 165, 28, 28, '#243a50');
    art += path('M0 506L197 383H765L960 506V600H0Z', '#b7c7c1') + path('M0 540L228 411H732L960 540', 'none', '#688e9c', 3);
    art += path('M0 439Q480 286 960 439M0 460Q480 321 960 460', 'none', '#b5ccc9', 6);
    art += repeat(13, i => path(`M${i * 80} ${447 - Math.sin(i / 12 * Math.PI) * 104}v20`, 'none', '#a7c8c7', 3));
    art += path('M-10 460Q-60 75 480 28Q1020 75 970 460', 'none', '#648898', 19) + path('M-10 460Q-60 75 480 28Q1020 75 970 460', 'none', '#c3d4cc', 3);
    art += path('M480 28V340M480 28Q164 123 129 399M480 28Q796 123 831 399', 'none', '#779ead', 5);
    art += repeat(7, i => path(`M${115 + i * 113} 600L${325 + i * 49} 422`, 'none', '#8ba8ae', 2));
    art += path('M210 570H302M658 570H750', 'none', '#a5ece6', 4);
    art += path('M364 230L391 222 429 238 393 240Z', '#c7d6d2') + path('M364 233L334 231', 'none', '#a7dbe7', 2);
  } else {
    art += ellipse(712, 166, 89, 89, '#b3adb9') + ellipse(735, 149, 82, 85, '#394c65') + ellipse(205, 122, 21, 21, '#c6c7c0');
    art += mountains('#57647a', 379) + path('M0 477Q259 365 478 458T960 443V600H0Z', '#8b8590');
    art += path('M197 600L429 459H536L666 600Z', '#a9a0a1');
    art += repeat(5, i => `<g transform="translate(${105 + i * 179} ${422 + i % 2 * 21})">${path(`M-33 0L-24 ${-107 - i % 3 * 33} 18 ${-117 - i % 3 * 33} 40 0Z`, '#596c76', '#9ba8aa', 2)}${path(`M0-23V${-83 - i % 3 * 33}m-11 20h22m-17 13h16`, 'none', '#83d0d0', 2)}</g>`);
    art += path('M361 453V239L397 204H565L600 239V453H559V269H402V453Z', '#586d77', '#9caaa9', 3);
    art += path('M396 229L433 185H571L565 204H397Z', '#a3afae') + path('M362 239L333 271V453H361', '#435b69');
    art += `<ellipse cx="480" cy="363" rx="56" ry="85" fill="#86d9dc18" stroke="#9ad9d7" stroke-width="3"/>`;
    art += path('M463 349L481 323 502 349 482 379Z', 'none', '#b4e7df', 3);
    art += path('M45 569L151 517 185 544 124 576ZM735 545L781 505 826 531 810 569Z', '#526674');
    art += repeat(11, i => path(`M${148 + i * 59} ${495 + i % 4 * 22}h${25 + i % 3 * 12}`, 'none', '#c0b2b088', 2));
  }
  return art;
}

const painters = { baker: london, palace: tomb, shanhai: immortal, qing: imperial, apocalypse: wasteland, space: cosmos };
const labels = {
  baker: ['苏格兰场', '泰晤士河码头'], palace: ['机关甬道', '青铜主墓室'],
  shanhai: ['秘境寻仙', '御剑凌云'], qing: ['红墙宫道', '御花园'],
  apocalypse: ['废墟商业街', '废弃地铁站'], space: ['星海观景甲板', '外星遗迹'],
};
export function additionalScene(theme, scene) {
  if (!painters[theme] || ![1, 2].includes(scene)) throw new Error(`未配置场景插画：${theme}/${scene}`);
  const art = `${painters[theme](scene)}${rect(0, 0, 960, 600, 'url(#extra-ground)')}`.replaceAll('extra-', `extra-${theme}-${scene}-`);
  return `<div class="drawn-world world-${theme} illustrated-theme" data-illustrated-scene="${scene}" aria-label="${labels[theme][scene - 1]}原创场景插画"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">${art}</svg></div>`;
}

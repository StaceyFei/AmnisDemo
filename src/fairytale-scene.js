const mushroom = (x, y, scale, color) => `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-18 0q-6-83 1-119h35q5 54 0 119Z" fill="#f3e6d3"/><path d="M-92-116q15-92 95-89 71 3 90 89-92 40-185 0Z" fill="${color}"/><path d="M-92-116q87 20 185 0" stroke="#f6dece" stroke-width="6"/><g fill="#f4e7d4" opacity=".8"><ellipse cx="-42" cy="-154" rx="13" ry="8" transform="rotate(-20 -42 -154)"/><ellipse cx="9" cy="-180" rx="14" ry="9"/><ellipse cx="47" cy="-145" rx="12" ry="8"/></g><path d="M-10-106v62m18-62v49" stroke="#d3b6b4" stroke-width="2"/></g>`;
const tree = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})"><path d="m0 600 9-328-61-105m62 161 75-129" stroke="#6e7770" stroke-width="22"/><ellipse cx="11" cy="135" rx="145" ry="154" fill="#779e87"/><ellipse cx="-45" cy="156" rx="110" ry="124" fill="#8dad90"/><path d="M-66 229q74-37 126-1" stroke="#abc0a0" stroke-width="3" opacity=".4"/></g>`;
const sparkle = (x, y, size = 4) => `<path d="m${x} ${y-size} ${size*.35} ${size*.65} ${size*.65} ${size*.35}-${size*.65} ${size*.35}-${size*.35} ${size*.65}-${size*.35}-${size*.65}-${size*.65}-${size*.35} ${size*.65}-${size*.35}Z" fill="#fff0c6"/>`;

export function fairytaleCover() {
  return fairytaleScene(2, true);
}

export function fairytaleScene(scene = 0, cover = false) {
  const night = scene === 2 && !cover;
  const names = ['爱丽丝仙境', '白雪公主森林', '灰姑娘舞会'];
  return `<div class="drawn-world world-fairytale illustrated-theme" data-illustrated-scene="${scene}" aria-label="${cover?'迪士尼风格梦幻城堡封面':names[scene]}原创童话场景插画"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="tale-sky" x2="0" y2="1"><stop stop-color="${night?'#354e8d':cover?'#79b5e0':'#9ccfc7'}"/><stop offset="1" stop-color="${night?'#9d89c3':'#f5cabb'}"/></linearGradient>
      <linearGradient id="tale-castle" x2=".6" y2="1"><stop stop-color="#fbe4e6"/><stop offset=".55" stop-color="#edd3df"/><stop offset="1" stop-color="#c4bddb"/></linearGradient>
      <linearGradient id="tale-roof" x2="1" y2="1"><stop stop-color="#739acb"/><stop offset="1" stop-color="#42689b"/></linearGradient>
      <linearGradient id="tale-path" x2="0" y2="1"><stop stop-color="#ede0c8"/><stop offset="1" stop-color="#cfc0ab"/></linearGradient>
      <radialGradient id="tale-light"><stop stop-color="#fff0c9" stop-opacity=".65"/><stop offset="1" stop-color="#fff0c9" stop-opacity="0"/></radialGradient>
    </defs>
    <path d="M0 0h960v600H0Z" fill="url(#tale-sky)"/>
    <circle cx="558" cy="100" r="${night?32:47}" fill="#f9e8cc"/><circle cx="558" cy="100" r="132" fill="url(#tale-light)"/>
    <path d="M0 310q168-97 323-36t254-11 383 14v323H0Z" fill="${night?'#727caa':'#82b59c'}"/><path d="M0 421q183-93 347-39t285-20 328 26v212H0Z" fill="${night?'#999ac2':'#9ac3a5'}"/>
    ${cover?`<path d="M211 136Q480-46 749 136" stroke="#fce9bc" stroke-width="2" stroke-opacity=".8"/><path d="M221 132Q480-36 739 132" stroke="#fff5d9" stroke-width="1" stroke-opacity=".4"/>${sparkle(740,130,8)}<g fill="#f9d5d3" opacity=".65"><ellipse cx="297" cy="133" rx="115" ry="25"/><ellipse cx="675" cy="179" rx="117" ry="27"/></g>`:''}
    ${scene === 0 ? `
      <path d="M280 600q220-126 139-215t118-75" stroke="url(#tale-path)" stroke-width="86"/>
      ${mushroom(303,398,.92,'#d88fa9')}${mushroom(650,396,1.12,'#ac95cf')}${mushroom(790,442,.54,'#df9dba')}
      <path d="M366 0q35 57 92 29t51 47" stroke="#7c8c81" stroke-width="7"/><path d="M496 75v20" stroke="#b8a77e" stroke-width="3"/>
      <circle cx="496" cy="126" r="37" fill="#e5cf9f" stroke="#b69b74" stroke-width="4"/><circle cx="496" cy="126" r="29" fill="#f3e5c9"/><path d="M496 103v23l17 10" stroke="#7f7e73" stroke-width="3" stroke-linecap="round"/><path d="M496 99v5m0 45v5m-26-28h5m43 0h5" stroke="#b09b74" stroke-width="2"/>
      <g transform="translate(490 363)"><ellipse rx="78" ry="21" fill="#f5e7d5" stroke="#c3b3a0" stroke-width="3"/><path d="M-57 18v61m112-61v61M-63 54H60" stroke="#9d8e83" stroke-width="5"/><path d="M-21-18q14-16 28-1v21h-26Z" fill="#eee2d5"/><path d="M7-16q24-12 20 3T7-1m-28-6-13-7 2 13 13 7" stroke="#f6e8d8" stroke-width="5"/><path d="M-17-22H3" stroke="#b9a6b8" stroke-width="3"/><path d="M36-3h17v10H36Z" fill="#beacc0"/></g>
      <g transform="translate(435 449)"><ellipse cy="1" rx="13" ry="17" fill="#f3eee1"/><circle cy="-17" r="11" fill="#faf4e8"/><ellipse cx="-5" cy="-34" rx="3.5" ry="14" fill="#f5eadc" transform="rotate(-12 -5 -34)"/><ellipse cx="5" cy="-35" rx="3.5" ry="14" fill="#f5eadc" transform="rotate(12 5 -35)"/><circle cx="4" cy="-19" r="1.4" fill="#5f625e"/><path d="M-10-5h19v12h-19Z" fill="#b597a5"/><circle cx="17" cy="5" r="7" fill="#dbc186" stroke="#b39c6f" stroke-width="1.5"/></g>
      <g transform="translate(604 205) rotate(18)"><rect x="-12" y="-20" width="24" height="40" rx="3" fill="#f3e6d3"/><path d="m0-8 6 8-6 8-6-8Z" fill="#af7c85"/></g>
    ` : scene === 1 ? `
      ${tree(120,0,.85)}${tree(858,-25,1.05)}
      <path d="M346 600q90-107 151-187" stroke="url(#tale-path)" stroke-width="72"/>
      <path d="M331 268h282v160H331Z" fill="#ecd8b7" stroke="#977d6b" stroke-width="3"/><path d="m303 272 162-143 177 143Z" fill="#b18478"/><path d="m313 265 152-126 161 126" stroke="#d1ab8f" stroke-width="5"/>
      <path d="M356 270v156m110-155v157m121-157v157m-253-75h276" stroke="#9c826c" stroke-width="8"/><path d="M443 428v-79q28-44 57 0v79Z" fill="#927e68"/><path d="M446 349q26-38 51 0v27h-51Z" fill="#f2d799"/>
      <path d="M362 302h53v46h-53Zm166 0h48v46h-48Z" fill="#ebd79a" stroke="#927a64" stroke-width="4"/><path d="M389 303v42m-24-20h48m139-21v42m-22-22h44" stroke="#b69c76" stroke-width="2"/>
      <path d="M582 205h22v-59h-22Z" fill="#aa9080"/><path d="M579 145h29" stroke="#d6b79a" stroke-width="5"/>
      ${Array.from({length:7},(_,i)=>`<g transform="translate(${350+i*38} ${467+i%2*8})"><ellipse cy="-5" rx="12" ry="5" fill="#b79474"/><path d="M-9 0v14m18-14v14" stroke="#947b66" stroke-width="3"/></g>`).join('')}
      <g transform="translate(550 413)"><path d="M-22 0h44l-7 27h-30Z" fill="#c2a17b" stroke="#957e67" stroke-width="2"/><path d="M-14 0q14-27 28 0" stroke="#a98e6e" stroke-width="3"/><circle cy="-7" r="9" fill="#b57e76"/><path d="m0-16 4-5" stroke="#7b8e65" stroke-width="2"/></g>
      <g transform="translate(666 397)" fill="#c2ad89"><path d="M-21 0h36l8-30 15-8 9 5-4 12-13 4-10 29-3 34h-5l-1-31h-20l-3 31h-5Z"/><path d="m35-36-4-12m6 10 7-9" stroke="#b6a381" stroke-width="2"/></g>
    ` : `
      <g fill="url(#tale-castle)" stroke="#a3a5c4" stroke-width="2"><path d="M325 254h309v169H325Z"/><path d="M306 174h62v249h-62Zm286 0h62v249h-62Zm-144-42h65v139h-65Z"/><path d="m294 174 43-66 43 66Zm286 0 43-66 43 66ZM439 132l42-68 42 68Z" fill="url(#tale-roof)"/><path d="M384 226h36v197h-36Zm156 0h36v197h-36Z"/><path d="m377 226 25-59 25 59Zm156 0 25-59 25 59Z" fill="url(#tale-roof)"/></g>
      <g stroke="#dfc48c" stroke-width="2"><path d="M337 66V49m144 15V40m142 68V90m-221 77v-19m156 19v-19"/></g><g fill="#eedba6"><path d="m337 49 19 6-19 5Zm144-9 22 7-22 7Zm142 50 18 6-18 5Z"/></g>
      <path d="M312 179h50m236 0h50m-193-42h51M325 262h309" stroke="#f9eee4" stroke-width="4"/>
      <circle cx="481" cy="186" r="24" fill="#e7dcba" stroke="#b5a282" stroke-width="3"/><path d="M481 169v18l-9-8" stroke="#8e8493" stroke-width="2"/>
      ${[342,394,564,622].map(x=>`<path d="M${x-9} 286v-30q9-19 18 0v30Z" fill="#f8e5b9"/><path d="M${x-9} 354v-33q9-19 18 0v33Z" fill="#ead8b1"/>`).join('')}
      <path d="M442 423v-95q38-57 76 0v95Z" fill="#f7e5b8" stroke="#b2a2aa" stroke-width="3"/><path d="M480 298v124" stroke="#d9c4b5" stroke-width="3"/>
      <path d="M420 426h124l25 22H395Zm-39 31h201l27 22H354Zm-41 32h283l32 27H308Z" fill="#e3d5cd" stroke="#b8a8b3" stroke-width="2"/>
      <g transform="translate(690 440)"><ellipse cy="-16" rx="39" ry="34" fill="#d6b998" stroke="#f2dbb2" stroke-width="2"/><path d="M0-49v65m-32-41h64" stroke="#c19f81" stroke-width="2"/><circle cx="-26" cy="23" r="15" stroke="#c4b391" stroke-width="3"/><circle cx="26" cy="23" r="15" stroke="#c4b391" stroke-width="3"/><path d="m-30-40 14-24h32l14 24" stroke="#d9c3a1" stroke-width="2"/></g>
      <g transform="translate(478 527)"><ellipse rx="54" ry="16" fill="#b598b1"/><path d="m-19-6 8-13 12 5 14 16-32 3-16-7 6-4Z" fill="#dcebea" stroke="#f9f4d9" stroke-width="2"/><path d="m-11-17 3 17" stroke="#fff8e0" stroke-width="1.5"/></g>
      ${Array.from({length:22},(_,i)=>sparkle((i*137+37)%960,30+(i*73)%250,i%3===0?4:2)).join('')}
    `}
    ${Array.from({length:19},(_,i)=>sparkle(220+(i*83)%500,260+(i*47)%250,2+i%3)).join('')}
    <g fill="${night?'#c89dac':'#c6a5b5'}">${Array.from({length:14},(_,i)=>`<circle cx="${i<7?i*42+42:665+(i-7)*40}" cy="${535+i%3*19}" r="${7+i%3*2}"/>`).join('')}</g>
    <path d="M0 600v-98q121-14 216 72l24 26Zm960 0v-111q-130 0-214 85l-24 26Z" fill="${night?'#767d97':'#839b82'}"/>
  </svg></div>`;
}

// Original dinosaur island scenery for all three destinations.
const fern = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})" stroke="#547555" stroke-width="3" stroke-linecap="round"><path d="M0 0q-5-60-43-86M0 0q10-79 57-102M0 0q-7-84 3-127"/><g stroke-width="9">${Array.from({length:6},(_,i)=>`<path d="m${-i*6} ${-i*13} -29-2m${i*7} ${-i*14} 29-8m${i*.5} ${-i*18} -17-12m${i*.5} ${-i*18} 18-13"/>`).join('')}</g></g>`;
const tyrannosaur = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">
  <path d="M-24-30Q-77-16-123-1q-54 14-120-12 59 46 119 41L-45 11Z" fill="#475d3d"/>
  <path d="M-78-29q33-48 94-37l40-28 22-56 44-17 60 9 15 20-4 28-28 12-37-10-18 25-21 27Q60 25-12 34l-36-10Z" fill="url(#jurassic-hide)" stroke="#3b4e35" stroke-width="2"/>
  <path d="M118-147q30-9 66 9m-70 25 50 8 18-10" stroke="#4a5738" stroke-width="3" stroke-linecap="round"/>
  <path d="m128-104 13 4 10-3 12 3 11-7-5 14-22 2Z" fill="#d9d1ad"/>
  <path d="M-28-9q-25 1-32 25l15 33-16 53h39l11-9-21-2 19-38-4-26 22-20Z" fill="#526544" stroke="#3b4e35" stroke-width="2"/>
  <path d="M14-4q-20 20-7 43l17 19-7 46h39l10-9-31-3 11-44-12-27 7-25Z" fill="#738052" stroke="#3b4e35" stroke-width="2"/>
  <path d="m75-58 10 17 18 3m-4-3 9 5m-9-5 10-2" stroke="#a6a172" stroke-width="5" stroke-linecap="round"/>
  <path d="M-59-40q47-30 90-5m-115 38 20 1m51-45 8 8m26-10 8 9m20-8 7 8" stroke="#9b9b67" stroke-width="3" opacity=".5"/>
  <ellipse cx="143" cy="-139" rx="4" ry="3" fill="#e5bb61"/><circle cx="144" cy="-139" r="1.8" fill="#192a25"/>
</g>`;
const brachiosaur = (x, y, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})" fill="#718b66" stroke="#4e6e52" stroke-width="2">
  <path d="M-53-26q-82-49-132 9l-97 17q104 7 159-17L-75 15l6 86h18l3-80 47 2 10 82h20L22 13q21-53 6-99L10-242q-2-25 12-34l17-3 13-15-10-13-31 1-25 20-12 40 9 161-14 48Z"/>
  <path d="m-117 15-4 82h15l8-75m111 1 13 73h16L28 12" fill="#587450"/>
  <path d="M-107-25q38-20 72 3M-11-212l10 119" stroke="#a2b391" stroke-width="4" opacity=".6"/><circle cx="29" cy="-294" r="2.5" fill="#253d30"/>
</g>`;

export function jurassicScene(scene = 0, { theme = 'jurassic', index = scene, name } = {}) {
  const names = ['公园大门', '腕龙湖谷', '霸王龙围场'];
  return `<div class="drawn-world world-${theme} illustrated-theme" data-illustrated-scene="${index}" aria-label="${name || names[scene]}原创恐龙场景插画"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="jurassic-sky" x2="0" y2="1"><stop stop-color="${scene===2?'#64776e':'#95b7a2'}"/><stop offset="1" stop-color="#e2d5a1"/></linearGradient>
      <linearGradient id="jurassic-hide" x1="0" y1="0" x2=".5" y2="1"><stop stop-color="#829263"/><stop offset="1" stop-color="#465d40"/></linearGradient>
      <linearGradient id="jurassic-mist" x2="0" y2="1"><stop stop-color="#dce4c7" stop-opacity=".5"/><stop offset="1" stop-color="#dce4c7" stop-opacity="0"/></linearGradient>
    </defs>
    <path d="M0 0h960v600H0Z" fill="url(#jurassic-sky)"/><circle cx="575" cy="97" r="40" fill="#eee1b3" opacity=".65"/>
    <path d="m0 294 143-121 103 81L449 71l203 185 149-135 159 161v318H0Z" fill="#6e9582"/><path d="m392 119 57-48 58 53-43-10-17 15-15-15Z" fill="#ced9bb"/>
    <path d="M0 321q93-102 194-32 92-107 186-35 109-81 199-12 107-78 198 19 127-85 183 41v298H0Z" fill="#436f55"/>
    <path d="M0 381q169-81 318-33t284-11 358 17v246H0Z" fill="#68865c"/>
    <path d="M0 290h960v157H0Z" fill="url(#jurassic-mist)"/>
    ${scene===1 ? `
      <path d="M156 412q144-97 398-39t306 46-282 89-437-46Z" fill="#83b6a5"/><path d="M220 431q183-37 381-7m-306 42h329" stroke="#c8d7b2" stroke-width="4" opacity=".6"/>
      ${brachiosaur(495,365,.83)}${brachiosaur(737,378,.35)}
      <path d="M0 600q221-147 327-93t633 50v43Z" fill="#7d8c60"/>
    ` : `
      <path d="M301 600q47-99 131-150l89-60h84l-48 99 54 111Z" fill="#a49d70"/><path d="M339 583q39-77 97-119m98 119-19-89" stroke="#7d805b" stroke-width="6" opacity=".55"/>
      ${tyrannosaur(scene===0?430:535,scene===0?330:352,scene===0?.93:1.12)}
      ${scene===0 ? `
        <g fill="#968b62" stroke="#675f44" stroke-width="3"><path d="M181 120h85v380h-85Zm513 0h85v380h-85Z"/><path d="M170 105h107v29H170Zm513 0h107v29H683Z"/><path d="M257 135q226-125 447 0v30q-226-120-447 0Z" fill="#5b6347"/></g>
        <path d="m257 255 28 21-1 227-27-13Zm447 0-28 21 1 227 27-13Z" fill="#564f36" stroke="#b8a273" stroke-width="3"/>
        <path d="M198 219h52m-52 47h52m-52 47h52m458-94h52m-52 47h52m-52 47h52" stroke="#b5a87b" stroke-width="3"/>
      ` : `
        <g stroke="#536c62" stroke-width="6">${[111,274,743,905].map(x=>`<path d="M${x} 262v231"/>`).join('')}</g><path d="M0 292h960M0 345h960M0 395h960" stroke="#b5bd98" stroke-width="2" opacity=".7"/>
        <g transform="translate(164 456)"><path d="m-62-41 23-42h62l22 42 17 6v35H-73v-30Z" fill="#6b7850" stroke="#435e45" stroke-width="3"/><path d="m-33-74-17 33H34L18-74Z" fill="#9ab6a5"/><circle cx="-46" cy="4" r="15" fill="#35483d"/><circle cx="38" cy="4" r="15" fill="#35483d"/><path d="M-68-26h117" stroke="#b0ae7c" stroke-width="3"/></g>
        <g fill="#737654" opacity=".8">${[0,1,2].map(i=>`<path d="m${430-i*47} ${485+i*34} 14-8 15 5-6 8 7 12-14 4-16-8Z"/>`).join('')}</g>
      `}
    `}
    <path d="M0 600V448q51-25 106 19l52 133Zm960 0V453q-68-28-110 21l-48 126Z" fill="#355840"/>
    ${fern(64,553,1.1)}${fern(878,557,1.2)}${fern(153,594,.6)}
  </svg></div>`;
}

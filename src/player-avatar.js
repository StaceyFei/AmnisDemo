import { expansionBack } from './expansion-avatar.js';
export function playerBack(theme) {
  const expanded = expansionBack(theme);
  if (expanded) return expanded;
  if (theme === 'space') return `<div class="follow-player" aria-hidden="true"><div class="player-ground-shadow"></div><div class="player-back-body"><svg viewBox="0 0 180 350" fill="none" role="img" aria-label="星际玩家航行服背影示意">
    <defs><linearGradient id="space-suit" x1="42" y1="80" x2="135" y2="238" gradientUnits="userSpaceOnUse"><stop stop-color="#e5ece6"/><stop offset="1" stop-color="#8ba9b5"/></linearGradient></defs>
    <g class="player-leg player-leg-left"><path d="m58 219 31 1-7 102H59Z" fill="#c1d1d3"/><path d="m58 316-5 23h34v-23Z" fill="#456879"/><path d="M60 273h24" stroke="#6f97a4" stroke-width="7"/></g>
    <g class="player-leg player-leg-right"><path d="m94 220 30-1-3 103H99Z" fill="#adc5cd"/><path d="M98 316v23h32l-7-23Z" fill="#456879"/><path d="M98 273h24" stroke="#6f97a4" stroke-width="7"/></g>
    <g class="player-arm player-arm-left"><path d="M57 87q-26 11-32 60l-4 40 25 3 25-83Z" fill="url(#space-suit)"/><path d="m23 180-2 24q12 13 21 1l5-20Z" fill="#4d7583"/><path d="m25 169 25 4" stroke="#6b99a5" stroke-width="8"/></g>
    <g class="player-arm player-arm-right"><path d="M123 87q26 11 32 60l4 40-25 3-25-83Z" fill="url(#space-suit)"/><path d="m134 185 4 20q12 11 21-1l-2-24Z" fill="#4d7583"/><path d="m131 173 25-4" stroke="#6b99a5" stroke-width="8"/></g>
    <path d="M75 66h31v26H75Z" fill="#bba28b"/><path d="M57 85q34-12 66 0l9 146H48Z" fill="url(#space-suit)"/><path d="M57 89q33 14 66 0M51 223h79" stroke="#557b8d" stroke-width="8"/>
    <rect x="64" y="102" width="52" height="99" rx="15" fill="#bfd2d5" stroke="#577b8e" stroke-width="3"/><path d="M74 120h32m-32 8h32m-32 8h32" stroke="#688d9b" stroke-width="3"/><path d="M76 173h28" stroke="#8de2e3" stroke-width="4"/><circle cx="90" cy="153" r="8" stroke="#779ba8" stroke-width="2"/>
    <path d="M63 41q0-25 27-25t27 25l-5 26q-23 13-44-1Z" fill="#e1e8e2" stroke="#668b9b" stroke-width="3"/><path d="M69 53h43" stroke="#799eab" stroke-width="5"/>
  </svg></div></div>`;
  if (['apocalypse', 'palace', 'wild', 'art', 'jurassic', 'museum'].includes(theme)) return `<div class="follow-player" aria-hidden="true"><div class="player-ground-shadow"></div><div class="player-back-body"><svg viewBox="0 0 180 350" fill="none" role="img" aria-label="${{palace:'古墓探险',apocalypse:'末世',wild:'自然探索',art:'画境漫游',jurassic:'恐龙探险',museum:'博物馆夜游'}[theme]}玩家背影示意">
    <defs><linearGradient id="survivor-jacket" x1="35" y1="90" x2="143" y2="236" gradientUnits="userSpaceOnUse"><stop stop-color="var(--player-cloth-light)"/><stop offset="1" stop-color="var(--player-cloth-dark)"/></linearGradient></defs>
    <g class="player-leg player-leg-left"><path d="m59 211 30 3-7 109H60Z" fill="#4a5553"/><path d="m59 316-7 22h32v-22Z" fill="#222f32"/></g>
    <g class="player-leg player-leg-right"><path d="m93 214 29-3 0 112H99Z" fill="#3f4d4c"/><path d="M98 316v22h32l-9-22Z" fill="#222f32"/></g>
    <g class="player-arm player-arm-left"><path d="M55 87Q30 98 25 153l-3 36 25 4 21-85Z" fill="url(#survivor-jacket)"/><path d="m23 186-1 23q12 13 20 0l5-19Z" fill="#bba287"/><path d="m25 177 24 5" stroke="#384744" stroke-width="9"/></g>
    <g class="player-arm player-arm-right"><path d="M123 87q23 11 28 66l7 36-25 4-23-85Z" fill="url(#survivor-jacket)"/><path d="m132 190 6 23q12 8 20-4l-2-23Z" fill="#bba287"/><path d="m132 183 23-5" stroke="#384744" stroke-width="9"/></g>
    <path d="M76 59h29v28H76Z" fill="#bba287"/><path d="M54 85q36-16 71 0l5 146H50Z" fill="url(#survivor-jacket)"/>
    <path d="M54 88q36 14 71 0m-73 131h76" stroke="#394943" stroke-width="8"/>
    <path d="m66 84-5 96m52-96 7 96" stroke="#303e3b" stroke-width="8"/>
    <rect x="65" y="95" width="51" height="100" rx="13" fill="#5b6553" stroke="#9c9b7d" stroke-width="2"/><path d="M70 119h40m-41 33h43m-27-54v89" stroke="#364841" stroke-width="3"/>
    <rect x="71" y="149" width="39" height="30" rx="4" fill="#737a5f"/><path d="M53 120v40m73-40v40" stroke="#a79b78" stroke-width="3"/>
    <path d="M66 39q0-25 24-25 27 0 27 25l-5 28q-23 18-41 0Z" fill="#252f2e"/><path d="m65 34 9-17 7 5 13-11 9 8 12 3 4 24-14-4-18 5-18-4Z" fill="#303937"/>
  </svg></div></div>`;
  return `<div class="follow-player" aria-hidden="true"><div class="player-ground-shadow"></div><div class="player-back-body"><svg viewBox="0 0 180 350" role="img" aria-label="玩家背影角色示意" fill="none">
    <defs>
      <linearGradient id="player-fabric" x1="40" y1="150" x2="142" y2="180" gradientUnits="userSpaceOnUse"><stop stop-color="var(--player-cloth-dark)"/><stop offset=".32" stop-color="var(--player-cloth)"/><stop offset=".64" stop-color="var(--player-cloth-light)"/><stop offset="1" stop-color="var(--player-cloth-dark)"/></linearGradient>
      <linearGradient id="player-hair" x1="62" y1="29" x2="116" y2="93" gradientUnits="userSpaceOnUse"><stop stop-color="#394039"/><stop offset=".4" stop-color="#212b29"/><stop offset="1" stop-color="#141d1e"/></linearGradient>
      <linearGradient id="player-sleeve" x1="25" y1="100" x2="64" y2="135" gradientUnits="userSpaceOnUse"><stop stop-color="var(--player-cloth-dark)"/><stop offset="1" stop-color="var(--player-cloth)"/></linearGradient>
    </defs>
    ${theme==='shanhai'?`<path d="m139 60-26 187" stroke="#bccaa8" stroke-width="9"/><path d="m137 37-3 26m-12-9 26 4" stroke="#e0e8c6" stroke-width="4" stroke-linecap="round"/><path d="m145 58q21 26 8 45" stroke="#9fc5b3" stroke-width="2"/>`:''}
    <g class="player-leg player-leg-left"><path d="M67 292h21l-3 37c-2 6-16 5-20 1l2-38Z" fill="#38433e"/><path d="m66 323-7 10c-2 5 3 8 12 8h13l1-16-19-2Z" fill="#202d2b"/><path d="M61 336h22" stroke="#b0afa0" stroke-opacity=".45" stroke-width="2"/></g>
    <g class="player-leg player-leg-right"><path d="M94 292h20l2 37c-4 5-17 6-20 0l-2-37Z" fill="#303d38"/><path d="m98 325 16-2 10 11c2 5-3 7-12 7H98v-16Z" fill="#202d2b"/><path d="M100 336h21" stroke="#b0afa0" stroke-opacity=".45" stroke-width="2"/></g>
    <g class="player-arm player-arm-left"><path d="m38 177-4 18c-2 9 0 15 5 16 4 1 6-5 7-8l3-18-11-8Z" fill="#c29e7f"/><path d="M60 80C44 85 35 109 30 134l-8 45 29 8 18-65-9-42Z" fill="url(#player-sleeve)"/><path d="m24 169 28 8-3 10-27-8 2-10Z" fill="var(--player-trim)"/><path d="m50 108-13 53" stroke="var(--player-cloth-light)" stroke-opacity=".4" stroke-width="2"/></g>
    <g class="player-arm player-arm-right"><path d="m132 182 2 20c1 7 5 11 9 8 4-2 3-10 1-15l-4-18-8 5Z" fill="#c29e7f"/><path d="M119 80c19 7 24 31 29 58l10 41-29 8-20-70 10-37Z" fill="url(#player-fabric)"/><path d="m129 177 27-8 2 10-28 8-1-10Z" fill="var(--player-trim)"/><path d="m132 107 13 54" stroke="var(--player-cloth-dark)" stroke-opacity=".5" stroke-width="2"/></g>
    <path d="M75 65h29l3 20H71l4-20Z" fill="#b49479"/>
    <path d="M60 80c9-7 19-9 30-9s21 2 30 9l-5 86c-1 36 12 83 15 142-21 10-59 10-81 0 3-59 16-107 15-142l-4-86Z" fill="url(#player-fabric)"/>
    <path d="M60 81c11 7 48 7 60 0l-3 12c-14 5-40 5-54 0l-3-12Z" fill="var(--player-trim)"/>
    <path d="M64 158c15 4 35 4 51 0v8c-15 4-36 4-51 0v-8Z" fill="var(--player-trim)"/>
    <path d="m89 168 1 137M70 181l-11 116M110 181l11 116" stroke="var(--player-cloth-dark)" stroke-opacity=".5" stroke-width="2"/>
    <path d="m77 181-6 119M103 181l7 119" stroke="var(--player-cloth-light)" stroke-opacity=".48" stroke-width="1.5"/>
    <path d="M51 296c22 8 53 8 77 0l2 12c-24 10-59 10-81 0l2-12Z" fill="var(--player-trim)"/>
    <path d="M68 127c4-7 10-7 14 0-4 7-10 7-14 0ZM99 127c4-7 10-7 14 0-4 7-10 7-14 0Z" stroke="var(--player-trim)" stroke-opacity=".7"/>
    <path d="M64 44c0-19 11-29 26-29s27 10 27 29l-3 21c-6 11-40 11-47 0l-3-21Z" fill="url(#player-hair)"/>
    <path d="M69 61c2 17 4 33 21 43 16-9 20-28 21-43-10 7-32 7-42 0Z" fill="url(#player-hair)"/>
    <path d="M77 41c-4 18-2 38 6 50M98 35c8 17 8 37 0 53" stroke="#67716a" stroke-opacity=".22" stroke-width="1.5" stroke-linecap="round"/>
    <ellipse cx="90" cy="18" rx="16" ry="11" fill="url(#player-hair)"/>
    <path d="M76 20c8 4 20 4 28 0" stroke="var(--player-trim)" stroke-width="3" stroke-linecap="round"/>
    <path d="m74 22-9 4m40-4 8-4" stroke="#cab98b" stroke-width="2" stroke-linecap="round"/>
  </svg></div></div>`;
}

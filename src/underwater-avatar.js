import { charactersFor } from './config/player-characters.js';

function diverArt({ back = false, closeup = false, male = false } = {}) {
  const id = `diver-${back ? 'player' : closeup ? 'face' : 'alan'}-${male ? 'm' : 'f'}`;
  return `<svg class="${back ? 'player-diver-art' : 'npc-art npc-art-diver'}" viewBox="${closeup ? '40 15 170 170' : '0 0 400 240'}" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="${id}-suit" x2=".4" y2="1"><stop stop-color="#386d76"/><stop offset="1" stop-color="#152e3e"/></linearGradient>
      <linearGradient id="${id}-tank" x2=".4" y2="1"><stop stop-color="#d2ddd2"/><stop offset=".5" stop-color="#8fa9a8"/><stop offset="1" stop-color="#466a76"/></linearGradient>
      <radialGradient id="${id}-skin" cx=".35" cy=".3"><stop stop-color="#d7b394"/><stop offset="1" stop-color="#987358"/></radialGradient>
    </defs>
    <g class="diver-body" stroke-linecap="round" stroke-linejoin="round">
      <path d="m224 134 64 23 26 35-25 13-34-30-46-17m21-31 67-2 33 33-19 15-33-25-49 10" fill="url(#${id}-suit)" stroke="#173d4c" stroke-width="2"/>
      <path d="m299 191 29 5 56 34q-39 5-83-9l-17-14Zm17-40 26 3 55 25q-32 15-81 1l-19-13Z" fill="#789f84" stroke="#244e5b" stroke-width="2"/>
      <path d="m314 207 56 17m-47-58 58 10" stroke="#b4cab1" stroke-width="2" opacity=".6"/>
      <path d="M115 91q23-21 45-4l70 30q21 15 3 43l-35 4-80-39Z" fill="url(#${id}-suit)" stroke="#153849" stroke-width="2"/>
      <path d="m130 92 51 22 34 15m-80-18 51 31" stroke="#74a09d" stroke-width="4" opacity=".7"/>
      <path d="M130 101q-11 12 2 32l34 29 23-5-8-18-28-29" fill="url(#${id}-suit)" stroke="#204552" stroke-width="2"/>
      <path d="m174 141 11 16 18-2 8-8-12-7Z" fill="url(#${id}-skin)"/>
      <path d="M111 89q-9 7-24-4l-10-18 21-11 18 20" fill="url(#${id}-skin)"/>
      <path d="M70 54q-2-31 31-32 28 2 34 26l-4 20-53 8Z" fill="#29372f"/>
      ${!male ? `<g fill="#29372f"><circle cx="77" cy="38" r="11"/><circle cx="91" cy="28" r="10"/><circle cx="110" cy="30" r="11"/><circle cx="124" cy="42" r="10"/></g>` : ''}
      ${back ? `<path d="M72 50q-5 38 28 43 24-1 32-30l-13-18Z" fill="#29372f"/><path d="M78 68q20-12 48-4" stroke="#739e91" stroke-width="5"/>` : `
        <path d="M75 46q11-20 36-10 24 9 16 38-9 27-29 20-24-7-23-48Z" fill="url(#${id}-skin)"/>
        <path d="M76 51q23-11 48 3l-4 23q-24 6-43-4Z" fill="#a5d8cf" fill-opacity=".35" stroke="#d2e9de" stroke-width="3"/>
        <path d="m100 51-2 23" stroke="#d2e9de" stroke-width="2"/><path d="m83 61 7 1m16 3 6 1" stroke="#253c38" stroke-width="2"/>
        <circle cx="104" cy="84" r="10" fill="#1d3943" stroke="#8caea3" stroke-width="2"/><path d="M112 87q30 38 59 20" stroke="#233c45" stroke-width="5"/>
      `}
      <path d="m141 70 54 22q17 8 11 25-6 14-21 10l-60-25q-14-7-7-22 6-15 23-10Z" fill="url(#${id}-tank)" stroke="#456672" stroke-width="2"/>
      <path d="m143 75-12 28m40-16-12 28" stroke="#254957" stroke-width="7"/><path d="m187 99 16 6" stroke="#d7e4d7" stroke-width="2"/>
      <path d="m122 71-10-7 3-7 15 6m-10 6 11 11" stroke="#809f98" stroke-width="4"/>
      <path d="M65 21q-6-10-1-17m-9 34q-12-6-13-16" stroke="#c1e6dc" stroke-width="2" opacity=".5"/>
    </g>
  </svg>`;
}

export const divingNpc = closeup => diverArt({ closeup });

export function divingPlayerBack(gender) {
  const character = charactersFor('wild').find(item => item.gender === gender);
  return `<div class="follow-player diving-player" data-character-name="${character.name}" data-character-gender="${gender}" aria-hidden="true"><div class="player-back-body">${diverArt({ back: true, male: gender === 'male' })}</div></div>`;
}

const escapeHTML = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

export const branchChoiceCards = (theme, choices = theme.branches) =>
  `<div class="story-choices ${choices.length === 3 ? 'story-choices-three' : ''}${theme.worldFirst ? ' branch-choice-cards' : ''}">${choices.map(item => `<button data-drama-branch="${item.id}">${theme.worldFirst ? `<img class="story-choice-art" src="${escapeHTML(item.poster)}" alt="" decoding="async"/>` : `<span class="story-choice-number">${item.number}</span>`}<span class="story-choice-copy"><strong>${escapeHTML(item.choiceTitle || item.title)}</strong><span>${escapeHTML(item.line)}</span>${item.action ? `<small>${escapeHTML(item.action)}</small>` : item.consequence ? `<small>${escapeHTML(item.consequence)}</small>` : ''}</span><span class="story-choice-arrow" aria-hidden="true">↗</span></button>`).join('')}</div>`;

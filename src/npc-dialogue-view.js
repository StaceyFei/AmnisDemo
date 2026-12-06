import { branchChoiceCards } from './branch-choice-view.js';

const escapeHTML = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function renderRouteDialogue({ backgroundSource, playerSource, playerName, npcArtwork, theme, icon }) {
  const npcName = escapeHTML(theme.warden.displayName);
  const npcLabel = escapeHTML(theme.warden.dialogueLabel);
  return `<section class="npc-face-view npc-route-dialogue" data-theme="${theme.id}"
    style="--drama-gold:${theme.color}" role="dialog" aria-modal="true" aria-label="与${npcName}面对面交谈">
    <div class="npc-face-scene"><img src="${escapeHTML(backgroundSource)}" alt=""/><div class="npc-face-shade"></div></div>
    <div class="npc-avatar-source" aria-hidden="true"></div>
    <header class="npc-face-header"><button data-action="exit-npc-dialogue">${icon('back')}<span>退出对话</span></button></header>
    <div class="npc-conversation-content">
      <div class="npc-dialogue-layout">
        <div class="npc-dialogue-stage" aria-label="双人对话">
          <article class="npc-character-preview" aria-label="${npcLabel}">
            <div class="npc-character-surface">
              <img class="npc-character-background" src="${escapeHTML(backgroundSource)}" alt=""/>
              <div class="npc-avatar-waiting" aria-hidden="true">${npcArtwork}</div>
              <div class="npc-avatar-stream" aria-label="${npcName}实时数字人画面"><canvas></canvas></div>
              <p class="npc-player-name">${npcLabel}</p>
            </div>
          </article>
          <aside class="npc-player-preview" aria-label="你的实时角色形象">
            <div class="npc-player-surface">
              <div class="source-surface" aria-hidden="true"><video muted autoplay playsinline></video></div>
              <div class="studio-editing-video" aria-label="你的实时角色化身"></div>
              <div class="studio-editing-placeholder">${playerSource
                ? `<img class="character-design-image" src="${escapeHTML(playerSource)}" alt="${escapeHTML(playerName)}形象" decoding="async"/><span class="character-design-status">加载形象…</span>`
                : '<span class="character-design-status">专属形象尚未生成</span>'}</div>
              <p class="npc-player-name">你 · ${escapeHTML(playerName)}</p>
              <div class="npc-avatar-controls">
                <button class="npc-player-enable" data-action="enable-npc-player-media" disabled><span>开启角色化身</span></button>
                <button class="npc-player-retry" data-action="retry-npc-player-media" hidden><span>重试角色化身</span></button>
                <button class="npc-player-stop" data-action="stop-npc-player-media" title="关闭角色化身" aria-label="角色化身已开启，点击关闭">${icon('check')}<span>角色化身已开启</span></button>
                <button class="npc-player-cancel" data-action="stop-npc-player-media" title="取消开启角色化身" aria-label="取消开启角色化身">${icon('close')}</button>
              </div>
              <p class="studio-output-status" role="status"></p>
              <span class="studio-camera-status" role="status">摄像头未开启</span>
            </div>
          </aside>
        </div>
        <div class="npc-subtitles" aria-label="对话字幕">
          <div class="npc-subtitle-line npc-subtitle"><span>${npcName}：</span><p data-caption="npc" tabindex="0" aria-label="${npcName}最近一轮对话" aria-live="polite"></p></div>
          <div class="npc-subtitle-line player-subtitle"><span>你：</span><p data-caption="player" tabindex="0" aria-label="你最近一轮对话" data-caption-hint aria-live="polite">你可以直接开口交谈</p></div>
        </div>
        <div class="npc-route-slot">
          <div class="npc-route-placeholder">
            <p>与${npcName}交谈，了解这片世界</p>
            <button class="npc-outpost-choices" data-drama-choices hidden>查看三条路线<span aria-hidden="true">↗</span></button>
          </div>
        </div>
      </div>
    <footer class="npc-face-footer">
      <div class="npc-call-controls">
        <div class="npc-microphone-control">
          <button class="npc-microphone-toggle" data-action="toggle-npc-microphone" aria-label="关闭麦克风" title="关闭麦克风" aria-pressed="true" disabled>${icon('mic', 'mic-on')}${icon('micOff', 'mic-off')}</button>
          <p class="npc-media-status" role="status">正在连接麦克风…</p>
        </div>
        <button class="npc-media-enable" data-action="enable-npc-media" hidden>重新连入对话</button>
        <button class="npc-call-end" data-action="exit-npc-dialogue" aria-label="结束对话，进入路线选项" title="结束对话">${icon('close')}</button>
      </div>
      <div class="npc-audio-meter" aria-label="麦克风音量">${'<i></i>'.repeat(5)}</div>
      <small class="npc-caption-status" hidden></small><small class="npc-voiceprint-status" hidden></small><small class="npc-model-note" hidden></small>
    </footer>
    </div>
  </section>`;
}

export function routeDialogueCards(theme, icon) {
  return `<section class="route-choice-dialog branch-choice-panel npc-route-cards" role="region" aria-label="${escapeHTML(theme.choiceHeading)}">
    <button class="route-choice-close" data-action="close-route-choices" aria-label="收起路线卡片" title="收起路线卡片">${icon('close')}</button>
    <h2>${escapeHTML(theme.choiceHeading)}</h2>
    ${branchChoiceCards(theme)}
  </section>`;
}

export function setNpcCaption(root, speaker, text) {
  const caption = root.querySelector(`[data-caption="${speaker}"]`);
  if (caption) {
    if (root.classList.contains('npc-route-dialogue')) {
      if (!text?.trim() || root.dataset.departingRoute) return;
      delete caption.dataset.captionHint;
      caption.title = text;
    }
    caption.textContent = text;
    // Long turns remain scrollable without moving portraits or cards.
    if (root.classList.contains('npc-route-dialogue') && document.activeElement !== caption) caption.scrollTop = 0;
  }
}

export function setNpcStatus(root, text) {
  if (root.dataset.departingRoute) return;
  root.dataset.callStatus = text;
  root.querySelector('.npc-media-status').textContent = root.dataset.micMuted === 'true' ? '麦克风已关闭' : text;
}

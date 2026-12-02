// Maps are separate exploration scenes, with no shared geography or live positions.
import { montyRoom } from './monty-hall.js';
const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
// Reuse the world's existing scene artwork; these are previews, not spatial maps.
const preview = (world, index) => world.localDrama ? montyRoom({ compact: true })
  : `<img src="${escape(world.sceneImages?.[index] || world.image)}" alt="" decoding="async"/>`;

export function miniMap(world, scene) {
  return `<button class="minimap-trigger" data-panel="map" aria-label="打开${escape(world.title)}地图列表，共${world.spots.length}张地图，当前地图${escape(world.spots[scene])}" aria-keyshortcuts="m" title="地图列表 · M">
    <span class="minimap-overview" aria-hidden="true"><span class="minimap-landscape">${preview(world, scene)}</span><span class="minimap-pages">${world.spots.map((_, index) => `<i class="${index === scene ? 'is-current' : ''}"></i>`).join('')}</span></span>
    <span class="minimap-copy"><span class="minimap-label"><strong>${escape(world.spots[scene])}</strong><kbd>M</kbd></span>
    <span class="minimap-count">${scene + 1} / ${world.spots.length}</span></span>
  </button>`;
}

export function worldMap(world, scene, target) {
  return `<div class="world-map-content"><div class="world-map-heading"><div><span>CHOOSE YOUR NEXT DREAM</span><h2>${escape(world.title)}</h2></div><span>${String(world.spots.length).padStart(2, '0')} 段梦境</span></div>
    <div class="world-map-scenes" role="group" aria-label="选择探索地图">
      ${world.spots.map((name, index) => `<button class="world-map-scene ${index === scene ? 'is-current' : ''}" data-scene="${index}" aria-label="${index === scene ? '当前地图' : world.interactiveDrama ? '前往地图' : '前往地图准备页'}：${escape(name)}" ${index === scene ? 'aria-current="true"' : ''}>
        <span class="world-map-window">${preview(world, index)}<span class="world-map-number">${String(index + 1).padStart(2, '0')}</span>${index === target ? '<span class="world-map-task">任务地图</span>' : ''}</span>
        <span class="world-map-scene-name"><strong>${escape(name)}</strong><small>${index === scene ? '<i></i>当前地图' : `${world.interactiveDrama ? '进入探索' : '前往准备'} <b aria-hidden="true">↗</b>`}</small></span>
      </button>`).join('')}
    </div><footer class="world-map-footer"><span>${world.interactiveDrama ? '点击地图，直接进入探索' : '点击地图，前往准备页'}</span><small>M 收起</small></footer></div>`;
}

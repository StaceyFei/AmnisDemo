import { captureScenePhoto } from './scene-photo.js';

// Store actual captured media locally; object URLs exist only for this page.
export function createTravelMedia({ onChange, onMessage, getWorldTitle = () => undefined }) {
  let db, pending = false, epoch = 0;
  let records = [];
  const ready = new Promise(resolve => {
    let request;
    try { request = indexedDB.open('dreamcraft-travel', 1); }
    catch { queueMicrotask(() => onMessage('本地存储不可用，记录仅保留在本次页面中。')); resolve(); return; }
    request.onupgradeneeded = () => request.result.createObjectStore('media', { keyPath: 'id' });
    request.onerror = () => { onMessage('本地存储不可用，记录仅保留在本次页面中。'); resolve(); };
    request.onsuccess = () => {
      db = request.result;
      const read = db.transaction('media').objectStore('media').getAll();
      read.onsuccess = () => { records = read.result.map(item => ({ ...item, url: URL.createObjectURL(item.blob) })); onChange(); resolve(); };
      read.onerror = () => resolve();
    };
  });
  async function save(blob, meta, kind, duration = 0) {
    if (!blob?.size) throw new Error('没有可保存的媒体记录。');
    await ready;
    const item = { ...meta, id: crypto.randomUUID(), kind, duration, createdAt: meta.createdAt ?? Date.now(), blob };
    if (db) {
      try {
        await new Promise((resolve, reject) => {
          const tx = db.transaction('media', 'readwrite');
          tx.objectStore('media').put(item);
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
          tx.onabort = () => reject(tx.error);
        });
      } catch { onMessage('存储空间不足，这条记录仅保留在本次页面中，请及时下载。'); }
    }
    records.unshift({ ...item, url: URL.createObjectURL(blob) });
    onChange();
  }
  function failure(error) {
    onMessage(error.message || '照片保存失败，请稍后重试。');
  }
  async function capture(meta, stage) {
    if (pending) return;
    pending = true;
    const token = epoch;
    onChange();
    try {
      const blob = await captureScenePhoto(stage);
      if (token !== epoch || !stage.isConnected) return;
      await save(blob, meta, 'photo');
      onMessage(`已保存「${meta.spot}」的照片。`);
    } catch (error) { failure(error); }
    finally { pending = false; onChange(); }
  }
  // The world system supplies the finished recording; this module never records video.
  async function addRecording(blob, meta, duration = 0) {
    try {
      if (!(blob instanceof Blob) || !blob.type.startsWith('video/')) throw new Error('系统录屏格式不可用。');
      await save(blob, meta, 'video', Math.max(0, Number(duration) || 0));
    } catch (error) { failure(error); }
  }
  function leave() { epoch++; }
  async function removePhoto(id) {
    await ready;
    const item = records.find(record => record.id === id && record.kind === 'photo');
    if (!item) return false;
    if (db) {
      try {
        await new Promise((resolve, reject) => {
          const tx = db.transaction('media', 'readwrite');
          tx.objectStore('media').delete(id);
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
          tx.onabort = () => reject(tx.error);
        });
      } catch {
        onMessage('照片删除失败，请稍后重试。');
        return false;
      }
    }
    records = records.filter(record => record.id !== id);
    URL.revokeObjectURL(item.url);
    onChange();
    return true;
  }
  async function removeWorld(id) {
    await ready;
    const removed = records.filter(item => item.worldId === id);
    records = records.filter(item => item.worldId !== id);
    removed.forEach(item => {
      URL.revokeObjectURL(item.url);
      if (db) db.transaction('media', 'readwrite').objectStore('media').delete(item.id);
    });
    onChange();
  }
  window.addEventListener('pagehide', event => { leave(); if (!event.persisted) records.forEach(item => URL.revokeObjectURL(item.url)); });
  // Resolve names by stable world ID so renaming also updates existing fragments.
  // Themed captures keep their source snapshot: a reused map can belong to
  // several themes. Retain captured names when a legacy world is unavailable.
  return { capture, addRecording, leave, removePhoto, removeWorld, ready, get records() { return records.map(item => ({ ...item, worldTitle: item.themeId || item.themeTitle ? item.worldTitle : getWorldTitle(item.worldId) || item.worldTitle })); }, get pending() { return pending; } };
}

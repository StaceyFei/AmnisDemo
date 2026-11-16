const database = 'dreamcraft.custom-worlds.v1';
let pending;
function open() {
  return pending ||= new Promise((resolve, reject) => {
    const request = indexedDB.open(database, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('worlds', { keyPath: 'id' }).createIndex('owner', 'owner');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => { pending = null; reject(request.error); };
  });
}
async function transact(mode, operation) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('worlds', mode);
    const request = operation(tx.objectStore('worlds'));
    tx.oncomplete = () => resolve(request.result);
    tx.onerror = tx.onabort = () => reject(tx.error);
  });
}
export async function saveCustomWorld(world, owner) {
  const value = { ...world, owner, references: (world.references || []).map(({ id, file }) => ({ id, file })) };
  await transact('readwrite', store => store.put(value));
}
export async function loadCustomWorlds(owner) {
  const values = await transact('readonly', store => store.index('owner').getAll(owner));
  // Older worlds have no creation timestamp; keep their original creation numbers.
  values.sort((a, b) => (Number(a.createdAt) || 0) - (Number(b.createdAt) || 0)
    || (Number(a.number) || 0) - (Number(b.number) || 0));
  return values.map(world => ({ ...world, references: (world.references || []).map(ref => ({ ...ref, url: URL.createObjectURL(ref.file) })) }));
}
export async function removeCustomWorld(id) {
  await transact('readwrite', store => store.delete(id));
}

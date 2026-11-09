// One confirmed character per world. Browsers without storage retain session choices.
const storageKey = 'dreamcraft.player-choices.v1';
const validGender = value => value === 'female' || value === 'male';

export function createPlayerChoices() {
  const choices = new Map();
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
      for (const [id, value] of Object.entries(stored)) {
        if (id && validGender(value)) choices.set(id, value);
      }
    }
  } catch { /* Missing, corrupt or unavailable storage starts with no choices. */ }
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(choices)));
      return true;
    } catch { return false; }
  }
  return {
    get: id => choices.get(id),
    set(id, value) {
      if (!id || !validGender(value)) return false;
      choices.set(id, value);
      return save();
    },
    remove(id) { choices.delete(id); save(); },
  };
}

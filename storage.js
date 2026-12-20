/* IndexedDB-backed persistence with a localStorage fallback for older browsers. */
(() => {
  const DB_NAME = 'liftday-storage-v1';
  const STORE = 'state';
  const KEY = 'current';
  let dbPromise;
  const open = () => {
    if (dbPromise) return dbPromise;
    if (!('indexedDB' in window)) return Promise.reject(new Error('IndexedDB unavailable'));
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(STORE);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('IndexedDB open failed'));
    });
    return dbPromise;
  };
  const transaction = (mode, action) => open().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = action(tx.objectStore(STORE));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('IndexedDB transaction failed'));
  }));
  async function load() {
    try {
      const raw = localStorage.getItem('liftday-v1');
      if (raw) {
        const value = JSON.parse(raw);
        try { await transaction('readwrite', store => store.put(value, KEY)); } catch {}
        return value;
      }
    } catch {}
    try {
      const value = await transaction('readonly', store => store.get(KEY));
      if (value) return value;
    } catch {}
    return null;
  }
  function save(value) {
    try { localStorage.setItem('liftday-v1', JSON.stringify(value)); } catch {}
    transaction('readwrite', store => store.put(value, KEY)).catch(() => {});
  }
  window.LiftdayStore = { load, save };
})();

// Локальное хранилище: все записи остаются на телефоне
(() => {
  const K = 'temlo-db';
  try {
    // записи, сделанные до смены названия
    const old = localStorage.getItem('qivo-db');
    if (old && !localStorage.getItem(K)) localStorage.setItem(K, old);
    localStorage.removeItem('qivo-db');
  } catch {}
  let D = {};
  try {
    D = JSON.parse(localStorage.getItem(K)) || {};
  } catch {}
  const L = new Set(),
    par = (p) => p.slice(0, p.lastIndexOf('/')),
    snap = (c) => ({
      metadata: { fromCache: false },
      docs: Object.keys(D)
        .filter((p) => par(p) === c)
        .map((p) => ({ id: p.slice(c.length + 1), data: () => D[p] })),
    });
  const put = () => localStorage.setItem(K, JSON.stringify(D)),
    tell = (p) => {
      for (const l of L) if (l.c === par(p)) l.f(snap(l.c));
    };
  const db = {
    doc: (p) => ({
      get: async () => ({ exists: p in D, data: () => D[p] }),
      set: async (v) => {
        const o = D[p];
        D[p] = JSON.parse(JSON.stringify(v));
        try {
          put();
        } catch (e) {
          if (o === undefined) delete D[p];
          else D[p] = o;
          throw e;
        }
        tell(p);
      },
      delete: async () => {
        delete D[p];
        put();
        tell(p);
      },
    }),
    collection: (c) => ({
      onSnapshot: (f) => {
        const l = { c, f };
        L.add(l);
        setTimeout(() => f(snap(c)));
        return () => L.delete(l);
      },
    }),
  };
  window.claude = { use: async (n) => (n === 'db' ? db : n === 'user' ? { id: async () => 'me' } : null) };
})();

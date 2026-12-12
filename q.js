// q.js – Meta-Bindung
export function Q(meta = 0) {
  const m = Number(meta);

  if (!Number.isFinite(m)) {
    throw new TypeError("meta muss eine endliche Zahl sein");
  }

  return {
    q: m,

    bind(x, y) {
      const a = Number(x);
      const b = Number(y);

      if (!Number.isFinite(a) || !Number.isFinite(b)) {
        throw new TypeError("x und y müssen endliche Zahlen sein");
      }

      return (a * b) + m;
    }
  };
}

// 1.js – Eingangssignal
export function EINGANG(preis, volumen, impuls, gewichte = {}) {
  const p = Number(preis);
  const v = Number(volumen);
  const i = Number(impuls);

  if (![p, v, i].every(Number.isFinite)) {
    throw new TypeError("Preis, Volumen und Impuls müssen Zahlen sein.");
  }

  const gewicht = {
    preis: Number(gewichte.preis ?? 1),
    volumen: Number(gewichte.volumen ?? 1),
    impuls: Number(gewichte.impuls ?? 1)
  };

  const eingang =
    p * gewicht.preis +
    v * gewicht.volumen +
    i * gewicht.impuls;

  return {
    preis: p,
    volumen: v,
    impuls: i,
    gewicht,
    eingang,
    status: eingang > 0 ? "FLOW" : eingang < 0 ? "BREAK" : "VOID"
  };
}

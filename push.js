function COMMANDER(input = {}) {
  const clamp = (value, min = 0, max = 100) =>
    Math.max(min, Math.min(max, Number(value) || 0));

  const stability = clamp(input.stability ?? 50);
  const liquidity = clamp(input.liquidity ?? 50);
  const demand = clamp(input.demand ?? 50);
  const supply = clamp(input.supply ?? 50);

  // Werte auf den Bereich -1 bis +1 normieren
  const demandSignal = (demand - 50) / 50;
  const supplySignal = (supply - 50) / 50;
  const liquidityFactor = liquidity / 100;
  const stabilityFactor = stability / 100;

  // Nachfrage erhöht, Angebot senkt den Impuls.
  // Liquidität und Stabilität reduzieren extreme Ausschläge.
  const rawImpact =
    (demandSignal - supplySignal) *
    (0.5 + 0.5 * liquidityFactor) *
    (0.5 + 0.5 * stabilityFactor);

  const impact = Math.max(-1, Math.min(1, rawImpact));

  return {
    cmd: input,
    impact: Number(impact.toFixed(4)),
    direction: impact > 0 ? "up" : impact < 0 ? "down" : "neutral",
    time: Date.now(),
    method: "deterministic-weighted-v1"
  };
}

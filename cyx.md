<section class="block" aria-labelledby="gs6-title">
  <h2 id="gs6-title">CYX · GOLDENER_SCHNITT_6</h2>

  <label>Marktwert
    <input id="cyx-markt" type="number" step="any" value="1">
  </label>
  <label>Economy-Wert
    <input id="cyx-economy" type="number" step="any" value="1">
  </label>
  <label>Industry-Wert
    <input id="cyx-industry" type="number" step="any" value="1">
  </label>
  <label>Bewegungswert
    <input id="cyx-bewegung" type="number" step="any" value="1">
  </label>

  <button id="cyx-calculate" type="button">Berechnen</button>
  <pre id="cyx-output" aria-live="polite">Werte eingeben und berechnen.</pre>
</section>

<script>
function EINGANG(markt, economy, industry, bewegung) {
  return markt.wert + economy.wert + industry.wert + bewegung.wert;
}

function AUSGANG(markt, economy, industry, bewegung) {
  return markt.wert * economy.wert * industry.wert * bewegung.wert;
}

function GOLDENER_SCHNITT_6(markt, economy, industry, bewegung) {
  const eingang = EINGANG(markt, economy, industry, bewegung);
  const ausgang = AUSGANG(markt, economy, industry, bewegung);

  return {
    eingang,
    ausgang,
    gs6: eingang === 0 ? null : ausgang / eingang
  };
}

document.getElementById("cyx-calculate").addEventListener("click", () => {
  const ids = ["markt", "economy", "industry", "bewegung"];
  const values = ids.map(id =>
    Number(document.getElementById(`cyx-${id}`).value)
  );
  const output = document.getElementById("cyx-output");

  if (!values.every(Number.isFinite)) {
    output.textContent = "Fehler: Bitte vier gültige Zahlen eingeben.";
    return;
  }

  const [m, e, i, b] = values;
  const markt = { wert: m };
  const economy = { wert: e };
  const industry = { wert: i };
  const bewegung = { wert: b };

  const result = GOLDENER_SCHNITT_6(markt, economy, industry, bewegung);
  const fmt = n => n.toLocaleString("de-DE", { maximumFractionDigits: 8 });

  output.textContent = [
    "EINGANG · Summe der vier Werte",
    `${fmt(m)} + ${fmt(e)} + ${fmt(i)} + ${fmt(b)} = ${fmt(result.eingang)}`,
    "",
    "AUSGANG · Produkt der vier Werte",
    `${fmt(m)} × ${fmt(e)} × ${fmt(i)} × ${fmt(b)} = ${fmt(result.ausgang)}`,
    "",
    "GS6 · AUSGANG ÷ EINGANG",
    result.gs6 === null
      ? "Nicht definiert: EINGANG ist 0."
      : `${fmt(result.ausgang)} ÷ ${fmt(result.eingang)} = ${fmt(result.gs6)}`
  ].join("\n");
});
</script>

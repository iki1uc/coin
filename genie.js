<section class="block" aria-labelledby="genie-title">
  <h2 id="genie-title">GENIE · Struktur bewerten</h2>

  <label for="genie-structure">Struktur</label>
  <input id="genie-structure" type="text"
         placeholder="z. B. Markt → Economy → Industry">

  <button id="genie-evaluate" type="button">Bewertung erzeugen</button>
  <pre id="genie-output" aria-live="polite">Noch keine Bewertung.</pre>
</section>

<script>
function GENIE_structure(struct) {
  return {
    id: `S-${Date.now()}`,
    struct,
    score: Math.round(Math.random() * 100)
  };
}

document.getElementById("genie-evaluate").addEventListener("click", () => {
  const struct = document.getElementById("genie-structure").value.trim();
  const output = document.getElementById("genie-output");

  if (!struct) {
    output.textContent = "Bitte zuerst eine Struktur eingeben.";
    return;
  }

  const result = GENIE_structure(struct);

  output.textContent = [
    `ID: ${result.id}`,
    `Struktur: ${result.struct}`,
    `GENIE-Score: ${result.score}/100`,
    "",
    "Hinweis: Der Score wird zufällig erzeugt und ist keine inhaltliche Bewertung."
  ].join("\n");
});
</script>

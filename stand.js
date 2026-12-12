<pre id="markt-output">Bereit…</pre>

<script type="module">
import { MARKT_STATION } from "./stand.js";

const trade = {
  p: 100,  // Preis
  v: 25,   // Volumen
  i: 0.8   // Impuls
};

const station = MARKT_STATION.station(trade);

document.getElementById("markt-output").textContent =
  JSON.stringify(station, null, 2);
</script>

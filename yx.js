<pre id="yx-output">Bereit…</pre>

<script type="module">
import { YX } from "./yx.js";

const ergebnis = YX(2, 3, 4);

document.getElementById("yx-output").textContent =
  JSON.stringify(ergebnis, null, 2);
</script>

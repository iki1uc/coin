// API.system.js — Browser-ES-Modul
export const VEC = {
  active: true,
  vector: true,
  genie: true,
  control: false,
  passage: false,
  state: "idle",
  trades: []
};

export function DOO_control() {
  VEC.control = true;
  VEC.state = "control-ready";
  return "DOO/IT Kontrolle aktiviert.";
}

export function DOOR_passage() {
  VEC.passage = true;
  VEC.state = VEC.control
    ? "stable-transition"
    : "tmp-transition";

  return VEC.control
    ? "DOOR stabil geöffnet → Kontrolle aktiv."
    : "DOOR geöffnet (tmp) → Übergang ohne Kontrolle.";
}

export function VECTOR_route(input) {
  if (!VEC.passage) return "Kein Übergang aktiv.";
  return `Routing über .VECTOR: ${input}`;
}

export function GENIE_rate(value) {
  if (!VEC.genie) return "GENIE nicht aktiv.";
  const score = Math.round(Math.random() * 100);
  return `GENIE Bewertung für '${value}': ${score}`;
}

export function VEC_trade(item) {
  if (!VEC.passage) return "Trade blockiert → kein Übergang.";

  const rating = GENIE_rate(item);
  VEC.trades.push({ item, rating });
  return `Trade ausgeführt: ${item} → ${rating}`;
}

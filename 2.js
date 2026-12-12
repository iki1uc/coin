import { EINGANG } from "./1.js";
import { STATION } from "./2.js";

const signal = EINGANG(12, 5, 2);
const station = STATION(signal);

console.log(station);
// {
//   axis: "STATION",
//   preis: 12,
//   volumen: 5,
//   impuls: 2,
//   gewicht: { preis: 1, volumen: 1, impuls: 1 },
//   eingang: 19,
//   status: "FLOW",
//   wert: 120
// }

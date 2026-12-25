import { intents } from "./intents.js";
import { normalize } from "./normalize.js";

export function detectIntent(message) {
  const text = ` ${normalize(message)} `;

  const match = intents.find((intent) =>
    intent.patterns.some((pattern) => text.includes(` ${pattern} `)),
  );

  return match ? match.name : "desconhecida";
}
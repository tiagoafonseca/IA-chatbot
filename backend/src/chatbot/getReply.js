import { detectIntent } from "./detectIntent.js";
import { responses } from "./responses.js";

export function getReply(message) {
  const intent = detectIntent(message);
  return responses[intent] ?? responses.desconhecida;
}

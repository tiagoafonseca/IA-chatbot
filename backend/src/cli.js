import { createInterface } from "node:readline/promises";
import { getReply } from "./chatbot/getReply.js";
import { normalize } from "./chatbot/normalize.js";

const terminal = createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log('Escreve uma mensagem ou "sair" para terminar.');

while (true) {
  const message = await terminal.question("Tu: ");

  if (normalize(message) === "sair") break;

  console.log(`Bot: ${getReply(message)}`);
}

terminal.close();

import { test } from "node:test";
import assert from "node:assert/strict";
import { getReply } from "../getReply.js";
import { responses } from "../responses.js";
import { intents } from "../intents.js";

test("responde a uma saudação", () => {
  assert.equal(getReply("Olá!"), responses.saudacao);
});

test("tem uma resposta para quando não percebe", () => {
  assert.equal(getReply("Qual é a capital de França?"), responses.desconhecida);
});

test("todas as intenções têm uma resposta", () => {
  for (const intent of intents) {
    // Verifica que existe uma resposta para intent.name.
    // Pista: assert.ok(valor, mensagem) falha se o valor for undefined.
    assert.ok(responses[intent.name], `Falta a resposta para "${intent.name}"`);
  }
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { detectIntent } from "../detectIntent.js";

test("reconhece uma saudação dentro de uma frase", () => {
  assert.equal(detectIntent("Olá, tudo bem?"), "saudacao");
});

test("não confunde partes de palavras com padrões", () => {
  assert.equal(detectIntent("Falamos depois"), "desconhecida");
});

test("devolve desconhecida quando não percebe", () => {
  assert.equal(detectIntent("Qual é a capital de França?"), "desconhecida");
});

test("reconhece um agradecimento dentro de uma frase", () => {
  assert.equal(detectIntent("Estou muito agradecido"), "agradecimento");
});

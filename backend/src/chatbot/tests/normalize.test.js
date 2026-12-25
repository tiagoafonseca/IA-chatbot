import { test } from "node:test";
import assert from "node:assert/strict";
import { normalize } from "../normalize.js";

test("remove maiúsculas, acentos e pontuação", () => {
  assert.equal(normalize("Olá!!"), "ola");
});

test("remove espaços a mais", () => {
  assert.equal(normalize("  Bom    dia  "), "bom dia");
});

test("remove os acentos", () => {
  assert.equal(normalize("avó, avô"), "avo avo");
});

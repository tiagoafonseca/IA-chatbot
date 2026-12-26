import { test } from "node:test";
import assert from "node:assert/strict";
import { validateMessage } from "../../validateMessage.js";

test("aceita uma mensagem válida", () => {
  assert.equal(validateMessage("Olá tudo bem?"), null);
});

test("recusa uma mensagem só com espaços", () => {
  assert.ok(validateMessage("   "));
});

test("aceita 500 caracteres e recusa 501", () => {
  assert.equal(validateMessage("a".repeat(500)), null);
  assert.ok(validateMessage("a".repeat(501)));
});

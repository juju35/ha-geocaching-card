import assert from "node:assert/strict";
import { test } from "node:test";
import { mod } from "./source.mjs";

const { resolveCaches, normalizeConfig } = mod;

test("sorts caches by distance and tracks found status", () => {
  const caches = resolveCaches(
    {
      caches: [
        { code: "GC2", name: "Far", distance_km: 5.0 },
        { code: "GC1", name: "Near", distance_km: 0.8 },
      ],
    },
    new Set(["GC1"]),
  );
  assert.equal(caches[0].code, "GC1");
  assert.equal(caches[0].found, true);
  assert.equal(caches[0].tone, "ok");
  assert.equal(normalizeConfig({ layout: "bad" }).layout, "hunt");
});

test("matching labels keep separate to-do entries", () => {
  const rows = ["a", "b"].map((key) => ({ code: key, name: "Same" }));
  const done = new Set(["a"]);
  const result = resolveCaches({ caches: rows }, done);
  assert.deepEqual(result.map((row) => row.todoKey), ["a", "b"]);
  assert.deepEqual(result.map((row) => row.found), [true, false]);
});

test("an unavailable to-do list cannot receive a completion", () => {
  const card = Object.create(mod.GeocachingCard.prototype);
  card._config = { todo_entity: "todo.home" };
  const list = { state: "unavailable" };
  card._hass = { states: { "todo.home": list } };
  assert.equal(card._canTick, false);
  list.state = "0";
  assert.equal(card._canTick, true);
});

test("what was ticked off by a name now shared stays so for the first one", () => {
  const rows = ["a", "b"].map((key) => ({ code: key, name: "Same" }));
  assert.deepEqual(resolveCaches({ caches: rows }, new Set(["Same"])).map((row) => row.found), [true, false]);
});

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

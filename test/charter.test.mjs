import assert from "node:assert/strict";
import { test } from "node:test";
import * as csstree from "css-tree";
import { distCode, mod } from "./source.mjs";

const { GC_CSS, geocachingScene } = mod;

test("all CSS rules parse cleanly with css-tree", () => {
  const errors = [];
  csstree.parse(GC_CSS, { onParseError: (err) => errors.push(err.message) });
  assert.deepEqual(errors, []);
});

test("charter: no filled buttons, 10 px tiles, 90 px banner, 40 px badge", () => {
  const ast = csstree.parse(GC_CSS);
  let buttonTransparent = false;
  let hoverTintOk = false;
  let tileRadiusOk = false;
  let bannerHeightOk = false;
  let badgeSizeOk = false;

  csstree.walk(ast, {
    visit: "Rule",
    enter(node) {
      const sel = csstree.generate(node.prelude);
      const block = csstree.generate(node.block);
      if (sel === "button" && block.includes("background:transparent")) buttonTransparent = true;
      if (sel === "button:hover" && block.includes("8%")) hoverTintOk = true;
      if (sel === ".tile" && block.includes("border-radius:10px")) tileRadiusOk = true;
      if (sel === ".banner" && block.includes("height:90px")) bannerHeightOk = true;
      if (sel === ".badge" && block.includes("width:40px") && block.includes("height:40px")) badgeSizeOk = true;
    },
  });

  assert.ok(buttonTransparent && hoverTintOk && tileRadiusOk && bannerHeightOk && badgeSizeOk);
});

test("the scene is drawn by day and by night, without round halos, and with ids of its own", () => {
  for (const night of [false, true]) {
    const svg = geocachingScene({ night, uid: "t1", ...{ distance: "0.9", found: [false, true] } });
    assert.ok(svg.includes('viewBox="0 0 520 90"'));
    assert.ok(!svg.includes("radialGradient"));
    assert.ok(!/undefined|NaN|@/.test(svg));
    assert.ok(svg.includes('id="t1-sky"') || svg.includes('id="t1sky"'));
    assert.ok(!geocachingScene({ night, uid: "t2", ...{ distance: "0.9", found: [false, true] } }).includes('"t1'));
  }
});

test("the scene follows what the card knows", () => {
  const scene = (state) => geocachingScene({ night: false, uid: "t1", distance: "0.9", found: [false, true], ...state });
  assert.ok(scene().includes(">0.9</text>"));
  assert.equal(scene({ found: [true, true] }).split("#2f9e59").length - 1, 2);
  // Nothing left to look for, or no cache at all: no distance, no pin.
  const empty = scene({ distance: "", found: [] });
  assert.ok(!empty.includes(">km</text>") && !empty.includes("#2f9e59"));
});

test("the ground bar keeps one plain colour: the veil behind the title stops above it", () => {
  const veil = mod.GC_CSS.match(/\.banner \.scrim \{([^}]*)\}/)[1];
  assert.match(veil, /inset: 0 0 8px;/);
});

test("the scene is never enlarged: on a wide card, its background goes on to the left", () => {
  assert.match(mod.GC_CSS, /\.banner \.scene \{[^}]*width: max\(100%, 520px\)/);
  assert.equal(distCode.includes("xMaxYMax slice"), false);
});

test("the walk leads to the first cache still to find", () => {
  const scene = (state) => geocachingScene({ night: false, uid: "t1", ...state });
  assert.match(scene({ distance: "1", found: [false, true] }), /class="walker left"/);
  assert.match(scene({ distance: "1", found: [true, false] }), /class="walker"/);
  assert.ok(!/class="(walker|target)/.test(scene({ distance: "", found: [true, true] })));
});

import { describe, expect, test } from "bun:test";
import clips from "../data/v3-clips.json";
import { cleanStoreName, GROUPS, pickClips, SECTIONS } from "./v3-video";

const q = (s) => new URLSearchParams(s);

describe("V3 promo links", () => {
  test("v plays known clips in order, once each; unknown ids are dropped", () => {
    expect(pickClips(q("v=i-d,M-D,M-B,nope,M-D,S-ASSIST,O"))).toEqual(["I-D", "M-D", "M-B", "S-ASSIST", "O-D"]);
  });

  test("O is the first main section's outro, O-E without one; a named O-SWITCH still plays", () => {
    expect(pickClips(q("v=I-E,M-E,O"))).toEqual(["I-E", "M-E", "O-E"]);
    expect(pickClips(q("v=I-B,M-B,M-C,O"))).toEqual(["I-B", "M-B", "M-C", "O-B"]);
    expect(pickClips(q("v=S-ASSIST,O"))).toEqual(["S-ASSIST", "O-E"]);
    expect(pickClips(q("v=M-E,O-SWITCH"))).toEqual(["M-E", "O-SWITCH"]);
  });

  test("legacy groups still play their full videos; bare or unusable links play a short preview", () => {
    expect(pickClips(q("group=A"))).toEqual(["I-A", "M-A", "S-SUPPORT", "S-ANALYTICS", "O-A"]);
    expect(pickClips(q("group=b"))).toEqual(["I-B", "M-B", "S-LANG", "O-B"]);
    expect(pickClips(q(""))).toEqual(["I-A", "M-A"]);
    expect(pickClips(q("v=<script>"))).toEqual(["I-A", "M-A"]);
  });

  test.each([
    ["I-B,M-B", 34],
    ["I-A,M-A", 38],
  ])("invitation %s uses only the matched captioned clips (%is)", (v, seconds) => {
    const ids = pickClips(q(`v=${v}`));
    expect(ids).toEqual(v.split(","));
    expect(Math.round(ids.reduce((sum, id) => sum + clips[id].length, 0))).toBe(seconds);
    for (const id of ids) expect(clips[id].cues.length).toBeGreaterThan(0);
  });

  test("every section has a published clip, and every group plays only known sections", () => {
    for (const id of Object.keys(SECTIONS)) expect(clips).toHaveProperty(id);
    for (const ids of Object.values(GROUPS)) for (const id of ids) expect(SECTIONS).toHaveProperty(id);
  });
});

describe("store names on our domain", () => {
  test("real shop names show, tidied", () => {
    expect(cleanStoreName("  Solace   Skin ")).toBe("Solace Skin");
    expect(cleanStoreName("Café Olé®")).toBe("Café Olé®");
    expect(cleanStoreName("Ben & Jerry's | UK")).toBe("Ben & Jerry's | UK");
    expect(cleanStoreName("ドラッグストア")).toBe("ドラッグストア");
  });

  test("markup, links, long text and empty names show no name", () => {
    for (const raw of ['<img src=x onerror=alert(1)>', "Visit evil.com/<b>", 'say "hi"', "x".repeat(41), "", null]) {
      expect(cleanStoreName(raw)).toBe("");
    }
  });
});

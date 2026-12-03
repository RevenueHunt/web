import { describe, expect, test } from "bun:test";
import clips from "../data/v3-clips.json";
import { cleanStoreName, GROUPS, pickClips, SECTIONS } from "./v3-video";

const q = (s) => new URLSearchParams(s);

describe("V3 promo links", () => {
  test("v plays known clips in order, once each; O is the outro; unknown ids are dropped", () => {
    expect(pickClips(q("v=i-d,M-D,M-B,nope,M-D,S-ASSIST,O"))).toEqual(["I-D", "M-D", "M-B", "S-ASSIST", "O-SWITCH"]);
  });

  test("group picks a video of the script; nothing usable falls back to group A", () => {
    expect(pickClips(q("group=b"))).toEqual(GROUPS.B);
    expect(pickClips(q(""))).toEqual(GROUPS.A);
    expect(pickClips(q("v=<script>"))).toEqual(GROUPS.A);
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

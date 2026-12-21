import { describe, expect, test } from "bun:test";
import worker from "./worker.js";

const FILE = new Uint8Array(100).map((_, i) => i);
const env = {
  ASSETS: {
    async fetch(request) {
      if (request.headers.get("range")) throw new Error("the browser's Range must not reach the assets");
      const path = new URL(request.url).pathname;
      if (path.endsWith("/assistant.abc.vtt")) return new Response("WEBVTT\n", { headers: { "content-type": "text/plain" } });
      if (!path.endsWith("/M-A.abc.mp4")) return new Response("not found", { status: 404 });
      return new Response(FILE, { headers: { "content-type": "video/mp4", etag: '"x"' } });
    },
  },
};
const clip = "https://revenuehunt.com/v3/clips/M-A.abc.mp4";
const get = (range, method = "GET", url = clip) =>
  worker.fetch(new Request(url, { method, headers: range ? { range } : {} }), env);

describe("V3 clips answer Range requests (Safari plays only from 206)", () => {
  test("bytes=0-1, Safari's first request: 206 with two bytes and the total size", async () => {
    const res = await get("bytes=0-1");
    expect(res.status).toBe(206);
    expect(res.headers.get("content-range")).toBe("bytes 0-1/100");
    expect(res.headers.get("content-length")).toBe("2");
    expect(res.headers.get("content-type")).toBe("video/mp4");
    expect([...new Uint8Array(await res.arrayBuffer())]).toEqual([0, 1]);
  });

  test("only public clips allow anonymous cross-origin playback, including range requests", async () => {
    for (const range of [null, "bytes=0-1"]) {
      const res = await get(range);
      expect(res.headers.get("access-control-allow-origin")).toBe("*");
      expect(res.headers.has("access-control-allow-credentials")).toBe(false);
    }
    const other = await get(null, "GET", "https://revenuehunt.com/other/M-A.abc.mp4");
    expect(other.headers.has("access-control-allow-origin")).toBe(false);
  });

  test("open-ended, suffix and past-the-end ranges", async () => {
    expect((await get("bytes=90-")).headers.get("content-range")).toBe("bytes 90-99/100");
    expect((await get("bytes=-10")).headers.get("content-range")).toBe("bytes 90-99/100");
    expect((await get("bytes=50-500")).headers.get("content-range")).toBe("bytes 50-99/100");
    const res = await get("bytes=100-");
    expect(res.status).toBe(416);
    expect(res.headers.get("content-range")).toBe("bytes */100");
  });

  test("no range, or several: the whole file, saying ranges are accepted, cached for good", async () => {
    for (const range of [null, "bytes=0-1,5-6"]) {
      const res = await get(range);
      expect(res.status).toBe(200);
      expect(res.headers.get("accept-ranges")).toBe("bytes");
      expect(res.headers.get("cache-control")).toContain("immutable");
      expect((await res.arrayBuffer()).byteLength).toBe(100);
    }
  });

  test("HEAD sends headers only; other methods are refused; a missing clip stays a 404", async () => {
    const head = await get("bytes=0-1", "HEAD");
    expect(head.status).toBe(206);
    expect(await head.text()).toBe("");
    expect((await get(null, "POST")).status).toBe(405);
    expect((await get(null, "GET", "https://revenuehunt.com/v3/clips/nope.mp4")).status).toBe(404);
  });
});

describe("the new admin's invitation videos", () => {
  test("a video answers ranges with CORS, like the clips", async () => {
    const res = await get("bytes=0-1", "GET", "https://revenuehunt.com/v3/invites/M-A.abc.mp4");
    expect(res.status).toBe(206);
    expect(res.headers.get("access-control-allow-origin")).toBe("*");
  });

  test("its captions are text/vtt with CORS, which a cross-origin <track> needs", async () => {
    const res = await get(null, "GET", "https://revenuehunt.com/v3/invites/assistant.abc.vtt");
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/vtt; charset=utf-8");
    expect(res.headers.get("access-control-allow-origin")).toBe("*");
    expect(await res.text()).toBe("WEBVTT\n");
  });
});

// Static assets answer a Range request with the whole file (200), and Safari and iPhones play a <video> only
// from a server that answers ranges with 206. So the paths listed in wrangler.jsonc run_worker_first (the V3
// promo clips, and the new admin's invitation videos with their captions) come here; everything else is served as a
// static asset before this Worker runs. Their names carry a content hash, so they are cached for good.
const CLIP_CACHE = "public, max-age=31536000, immutable";

export async function serveClip(request, env) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { allow: "GET, HEAD" } });
  }
  // Ask for the whole file, without the browser's Range or validators.
  const asset = await env.ASSETS.fetch(new Request(request.url));
  if (!asset.ok) return asset;

  const body = await asset.arrayBuffer();
  const size = body.byteLength;
  const headers = new Headers(asset.headers);
  // The Shopify admin plays these public clips anonymously, without sending site cookies; a <track> needs CORS too.
  headers.set("access-control-allow-origin", "*");
  if (new URL(request.url).pathname.endsWith(".vtt")) headers.set("content-type", "text/vtt; charset=utf-8");
  headers.set("accept-ranges", "bytes");
  headers.set("cache-control", CLIP_CACHE);
  headers.set("x-content-type-options", "nosniff");
  const head = request.method === "HEAD";

  const range = parseRange(request.headers.get("range"), size);
  if (range === "unsatisfiable") {
    return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
  }
  if (!range) {
    headers.set("content-length", String(size));
    return new Response(head ? null : body, { status: 200, headers });
  }
  headers.set("content-range", `bytes ${range.start}-${range.end}/${size}`);
  headers.set("content-length", String(range.end - range.start + 1));
  return new Response(head ? null : body.slice(range.start, range.end + 1), { status: 206, headers });
}

// One range of the three single-range forms: "0-99", "90-", "-10". Several ranges, or anything else, get the
// whole file (null), which HTTP allows.
export function parseRange(header, size) {
  const m = header && /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (m[1] === "" && m[2] === "")) return null;
  if (m[1] === "") {
    const suffix = Number(m[2]);
    if (suffix === 0) return "unsatisfiable";
    return { start: Math.max(0, size - suffix), end: size - 1 };
  }
  const start = Number(m[1]);
  const end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  if (start >= size || start > end) return "unsatisfiable";
  return { start, end };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/v3/clips/") || url.pathname.startsWith("/v3/invites/")) return serveClip(request, env);
    // OpenAI's verifier wants the file at its exact .html address; static assets would 307 it to the
    // extensionless path, so serve that path's content here.
    if (url.pathname.startsWith("/openai-business-profile-")) {
      url.pathname = url.pathname.replace(/\.html$/, "");
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};

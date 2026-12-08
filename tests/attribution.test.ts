// Behaviour of the `revenuehunt_attribution` cookie script in src/layouts/Base.astro.
//
// The script is inline (is:inline) so there is no module to import: this test cuts
// it out of the layout source and runs it against a tiny fake document/window,
// one call per page view. That exercises the real code the site ships.
//
// Run with:  bun run test:attribution

import { beforeEach, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const layout = readFileSync(new URL("../src/layouts/Base.astro", import.meta.url), "utf8");
// The script body: from the <script is:inline> that holds the cookie name to its </script>.
const marker = layout.indexOf('var COOKIE = "revenuehunt_attribution"');
const open = layout.lastIndexOf("<script is:inline>", marker) + "<script is:inline>".length;
const SCRIPT = layout.slice(open, layout.indexOf("</script>", marker));

// A cookie jar that behaves like document.cookie closely enough for this script:
// reading joins name=value pairs, writing sets one cookie and ignores attributes.
let jar: Record<string, string> = {};
const fakeDocument = {
  referrer: "",
  get cookie() {
    return Object.entries(jar)
      .map(([k, v]) => `${k}=${v}`)
      .join("; ");
  },
  set cookie(c: string) {
    const [pair] = c.split(";");
    const eq = pair!.indexOf("=");
    jar[pair!.slice(0, eq).trim()] = pair!.slice(eq + 1);
  },
};

/** One page view of `url`, arriving from `referrer`. */
function visit(url: string, referrer = ""): void {
  const u = new URL(url);
  fakeDocument.referrer = referrer;
  const fakeWindow = {
    location: { search: u.search, pathname: u.pathname, hostname: u.hostname, protocol: u.protocol },
  };
  new Function("document", "window", SCRIPT)(fakeDocument, fakeWindow);
}

/** Close the browser: the session cookie goes, the attribution cookie stays. */
function endSession(): void {
  delete jar["revenuehunt_attribution_session"];
}

/** The cookie's shape, as Base.astro writes it (only the fields the tests read). */
type Touch = Record<string, string | undefined>;
type AttributionCookie = Touch & { visits?: number; last?: Touch };

function cookie(): AttributionCookie {
  return JSON.parse(decodeURIComponent(jar["revenuehunt_attribution"]!));
}

describe("revenuehunt_attribution cookie", () => {
  beforeEach(() => {
    jar = {};
  });

  test("first visit records the first touch and one visit", () => {
    visit("https://revenuehunt.com/?utm_source=newsletter&utm_medium=email&utm_campaign=dec");
    const c = cookie();
    expect(c.source).toBe("newsletter");
    expect(c.medium).toBe("email");
    expect(c.campaign).toBe("dec");
    expect(c.visits).toBe(1);
    expect(c.last).toBeUndefined();
  });

  test("clicks between our own pages are not a new source or a new visit", () => {
    visit("https://revenuehunt.com/", "https://www.google.com/");
    visit("https://revenuehunt.com/pricing/", "https://revenuehunt.com/");
    const c = cookie();
    expect(c.source).toBe("google");
    expect(c.medium).toBe("organic");
    expect(c.visits).toBe(1);
    expect(c.last).toBeUndefined();
  });

  test("a later paid visit becomes `last` and keeps the first touch", () => {
    visit("https://revenuehunt.com/", "https://www.google.com/");
    endSession();
    visit("https://revenuehunt.com/?gclid=ABC", "https://www.google.com/");
    const c = cookie();
    expect(c.source).toBe("google");
    expect(c.medium).toBe("organic");
    expect(c.visits).toBe(2);
    expect(c.last?.medium).toBe("cpc");
    expect(c.last?.gclid).toBe("ABC");
  });

  test("a direct return visit counts but does not replace `last`", () => {
    visit("https://revenuehunt.com/?fbclid=F1");
    endSession();
    visit("https://revenuehunt.com/?utm_source=partner&utm_medium=referral");
    endSession();
    visit("https://revenuehunt.com/");
    const c = cookie();
    expect(c.medium).toBe("paid_social");
    expect(c.visits).toBe(3);
    expect(c.last?.source).toBe("partner");
  });

  test("coming back from Shopify (App Store, admin) does not replace a paid `last`", () => {
    visit("https://revenuehunt.com/", "https://www.google.com/");
    endSession();
    visit("https://revenuehunt.com/?gclid=ABC");
    endSession();
    visit("https://revenuehunt.com/pricing/", "https://apps.shopify.com/product-recommendation-quiz-revenuehunt");
    const c = cookie();
    expect(c.visits).toBe(3);
    expect(c.last?.gclid).toBe("ABC");
  });

  test("a cookie from the old first-touch-only script is kept and upgraded", () => {
    jar["revenuehunt_attribution"] = encodeURIComponent(
      JSON.stringify({ source: "bing", medium: "organic", timestamp: "2026-01-01T00:00:00.000Z" }),
    );
    visit("https://revenuehunt.com/");
    const c = cookie();
    expect(c.source).toBe("bing");
    expect(c.timestamp).toBe("2026-01-01T00:00:00.000Z");
    expect(c.visits).toBe(2);
  });

  test("the GA4 client_id is picked up once GTM has set _ga", () => {
    visit("https://revenuehunt.com/");
    jar["_ga"] = "GA1.1.123456.789012";
    endSession();
    visit("https://revenuehunt.com/");
    expect(cookie().client_id).toBe("123456.789012");
  });
});

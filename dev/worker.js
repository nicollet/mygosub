/**
 * Password gate for the dev deployment (mygosub-dev).
 *
 * Every request must carry a valid HTTP Basic Authorization header; only then is
 * the static site handed to the ASSETS binding. Credentials come from the Worker
 * config:
 *   DEV_USER      plain var in wrangler.dev.toml ("dev")
 *   DEV_PASSWORD  secret (`wrangler secret put DEV_PASSWORD -c wrangler.dev.toml`)
 *
 * run_worker_first = true in wrangler.dev.toml is what makes this reliable: it
 * forces requests through this handler instead of letting matching files be
 * served straight from the asset store.
 */

/** Constant-time string comparison (hashes both sides so length is not leaked). */
async function safeEqual(a, b) {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b)),
  ]);
  const va = new Uint8Array(ha);
  const vb = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < va.length; i++) diff |= va[i] ^ vb[i];
  return diff === 0;
}

function unauthorized(message) {
  return new Response(message, {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="mygosub dev", charset="UTF-8"',
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export default {
  async fetch(request, env) {
    if (!env.DEV_PASSWORD) {
      // Fail closed: never serve the site if the secret has not been set.
      return new Response("DEV_PASSWORD is not configured for this Worker.", {
        status: 500,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      });
    }

    const provided = request.headers.get("Authorization") || "";
    const expected =
      "Basic " + btoa(`${env.DEV_USER || "dev"}:${env.DEV_PASSWORD}`);

    if (!(await safeEqual(provided, expected))) {
      return unauthorized("Authentication required.");
    }

    const response = await env.ASSETS.fetch(request);

    // Keep the dev copy out of search engines even though it is gated.
    const headers = new Headers(response.headers);
    headers.set("X-Robots-Tag", "noindex, nofollow");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};

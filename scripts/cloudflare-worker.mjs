export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    if (url.pathname === "/simulator") {
      url.pathname += "/";
      return Response.redirect(url, 308);
    }

    const asset = await env.ASSETS.fetch(request);
    const headers = new Headers(asset.headers);
    headers.set("X-Study-Source", "assets");
    headers.set("X-Study-Revision", env.REVISION);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("X-Frame-Options", "DENY");
    headers.set("Cache-Control", "no-cache");
    let body = asset.body;
    if (body && asset.ok && headers.get("content-type")?.startsWith("text/html")) {
      body = await asset.arrayBuffer();
      const hash = await crypto.subtle.digest("SHA-256", body);
      headers.set("X-Study-HTML-SHA256", Array.from(new Uint8Array(hash),
        byte => byte.toString(16).padStart(2, "0")).join(""));
      headers.delete("content-length");
      headers.delete("content-encoding");
    }
    return new Response(body, { status: asset.status, headers });
  }
};

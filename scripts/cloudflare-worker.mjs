const source = "https://vanhoangkha.github.io/aws-saa-c03-study-guide-/";

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    if (pathname === "/simulator") return Response.redirect(new URL("/simulator/", request.url), 308);
    if (!/^\/(?:index\.html|LICENSE|NOTICE|assets\/[\w.-]+|simulator\/(?:[\w.-]+)?)?$/.test(pathname)) {
      return new Response("Not found", { status: 404 });
    }
    try {
      const upstream = await fetch(source + pathname.slice(1), {
        method: request.method,
        redirect: "manual",
        signal: AbortSignal.timeout(6000),
        cf: { cacheEverything: true, cacheTtlByStatus: { "200-299": 60, "400-599": -1 } }
      });
      if (upstream.ok) {
        const headers = new Headers(upstream.headers);
        headers.set("Cache-Control", "public, max-age=60, must-revalidate");
        headers.set("X-Content-Type-Options", "nosniff");
        headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
        headers.set("X-Frame-Options", "DENY");
        headers.set("X-Study-Source", "pages");
        let body = upstream.body;
        if (body && headers.get("content-type")?.startsWith("text/html")) {
          // Cloudflare can inject browser checks after this Worker returns.
          body = await upstream.arrayBuffer();
          const hash = await crypto.subtle.digest("SHA-256", body);
          headers.set("X-Study-HTML-SHA256", Array.from(new Uint8Array(hash),
            byte => byte.toString(16).padStart(2, "0")).join(""));
          headers.delete("content-encoding");
          headers.delete("content-length");
        }
        return new Response(body, { status: upstream.status, headers });
      }
      if (upstream.status === 404) return new Response("Not found", { status: 404 });
    } catch {
      // Serve the last bundled snapshot if Pages is unavailable.
    }
    const backup = await env.ASSETS.fetch(request);
    const response = new Response(backup.body, backup);
    response.headers.set("X-Study-Source", "snapshot");
    return response;
  }
};

const SOURCE = "https://fo-energie-rte.github.io/calculette-offshore-fo-energie/frais-deplacement-fo-rte/";
export default {
  async fetch(request) {
    const path = new URL(request.url).pathname;
    if (path === "/favicon.ico") return new Response(null, {status: 204});
    if (path !== "/" && path !== "/index.html") return new Response("Page introuvable", {status: 404});
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Méthode non autorisée", {status: 405, headers: {Allow: "GET, HEAD"}});
    }
    try {
      const upstream = await fetch(SOURCE, {
        method: request.method,
        headers: {Accept: "text/html"},
        redirect: "follow"
      });
      if (!upstream.ok) throw new Error("Source indisponible : " + upstream.status);
      return new Response(upstream.body, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=300",
          "X-Content-Type-Options": "nosniff"
        }
      });
    } catch (error) {
      console.error(JSON.stringify({event: "source_unavailable", message: String(error)}));
      return new Response("L’outil est momentanément indisponible. Réessaie dans quelques instants.", {
        status: 502,
        headers: {"Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store"}
      });
    }
  }
};

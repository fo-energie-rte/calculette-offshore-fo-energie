import frais from "./frais.html";
import salaires from "./salaires.html";

const pages = new Map([
  ["/frais-deplacement-fo-rte/", frais],
  ["/grille-salaires-fo-rte/", salaires]
]);
const aliases = new Map([
  ["/", "/frais-deplacement-fo-rte/"],
  ["/frais-deplacement/", "/frais-deplacement-fo-rte/"],
  ["/grille-salaires-2027/", "/grille-salaires-fo-rte/"]
]);

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Méthode non autorisée", {status:405,headers:{Allow:"GET, HEAD"}});
    }
    if (url.protocol === "http:") {
      url.protocol = "https:";
      return Response.redirect(url.href, 301);
    }
    if (url.pathname === "/favicon.ico") return new Response(null,{status:204});
    let path = url.pathname.replace(/\/index\.html$/, "/");
    if (aliases.has(path)) {
      url.pathname = aliases.get(path);
      return Response.redirect(url.href,302);
    }
    if (pages.has(path + "/")) {
      url.pathname = path + "/";
      return Response.redirect(url.href,301);
    }
    const html = pages.get(path);
    if (html === undefined) return new Response("Page introuvable",{status:404});
    return new Response(request.method === "HEAD" ? null : html, {
      status:200,
      headers:{
        "Content-Type":"text/html; charset=utf-8",
        "Cache-Control":"public, max-age=300",
        "X-Content-Type-Options":"nosniff"
      }
    });
  }
};

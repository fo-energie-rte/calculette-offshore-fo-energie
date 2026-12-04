export default {
  fetch(request) {
    const destination = new URL("https://outils.fo-energie-rte.fr/frais-deplacement-fo-rte/");
    destination.search = new URL(request.url).search;
    return Response.redirect(destination.href, 301);
  }
};

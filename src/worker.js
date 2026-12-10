// Redirect www.nastasjaterry.com/* -> https://nastasjaterry.com/* (301, path and query kept).
// Everything else is served from the static assets in ./public.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.nastasjaterry.com") {
      url.protocol = "https:";
      url.hostname = "nastasjaterry.com";
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};

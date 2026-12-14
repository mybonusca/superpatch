// 301 the production pages.dev hostname to the canonical domain,
// preserving path and query string. Exact-host match only, so preview
// deployments (<hash>.superpatch.pages.dev) and the custom domain are untouched.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "superpatch.pages.dev") {
    url.protocol = "https:";
    url.hostname = "superpatch.mybonus.ca";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}

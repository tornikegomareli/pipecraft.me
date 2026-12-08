// The count of the visits (client/lib/count.ts) goes to PostHog through this site's own address, /relay, because
// many developers block the addresses of PostHog itself. PostHog's own code comes from its assets host. All else
// goes to its API host.
const POSTHOG = { api: "eu.i.posthog.com", assets: "eu-assets.i.posthog.com" };

export async function relay(request: Request, url: URL): Promise<Response> {
  const path = url.pathname.slice("/relay".length);
  const host = path.startsWith("/static/") || path.startsWith("/array/") ? POSTHOG.assets : POSTHOG.api;
  const headers = new Headers(request.headers);
  // No cookie of this site goes to PostHog
  headers.delete("cookie");
  headers.delete("host");
  // The address of the visitor does, so that PostHog can name the country. App Platform puts it in
  // do-connecting-ip: its x-forwarded-for holds the address of its own proxy.
  const visitor = request.headers.get("do-connecting-ip");
  if (visitor) headers.set("x-forwarded-for", visitor);
  const body = request.method === "GET" || request.method === "HEAD" ? undefined : await request.arrayBuffer();
  return fetch(`https://${host}${path}${url.search}`, { method: request.method, headers, body });
}

const ORIGIN = "https://nexora-hq.eda123.workers.dev";
const HOME = new Set(["/", "/index.html", "/ru", "/ru/", "/ru/index.html"]);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (HOME.has(url.pathname)) return context.next();

  if (url.pathname.startsWith("/assets/timanov/")) return context.next();

  if (url.pathname.startsWith("/assets/")) {
    const local = await context.next();
    const type = local.headers.get("content-type") || "";
    if (local.ok && !type.includes("text/html")) return local;
  }

  const target = new URL(url.pathname + url.search, ORIGIN);
  const headers = new Headers(context.request.headers);
  headers.delete("host");
  const init = {
    method: context.request.method,
    headers,
    redirect: "manual",
  };
  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    init.body = context.request.body;
  }
  const upstream = await fetch(target, init);
  const out = new Headers(upstream.headers);
  const location = out.get("location");
  if (location && location.includes("nexora-hq.eda123.workers.dev")) {
    out.set("location", location.replace("https://nexora-hq.eda123.workers.dev", url.origin));
  }
  return new Response(upstream.body, { status: upstream.status, statusText: upstream.statusText, headers: out });
}

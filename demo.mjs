import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { loadCatalog } from "./catalog.mjs";

const files = new Map([
  ["/", ["index.html", "text/html"]],
  ["/app.mjs", ["app.mjs", "text/javascript"]],
  ["/catalog.mjs", ["catalog.mjs", "text/javascript"]],
  ["/embed.mjs", ["embed.mjs", "text/javascript"]],
  ["/styles.css", ["styles.css", "text/css"]],
]);

// Serve only the demo files. Fetch the live catalog server-side so no cross-origin setup is needed.
const server = createServer(async (request, response) => {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "no-referrer");
  response.setHeader("Content-Security-Policy", "default-src 'self'; img-src https://bodyanimations-media.imep.dev data:; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
  const send = (status, body, type = "text/plain") => {
    response.writeHead(status, { "Content-Type": type + "; charset=utf-8" });
    response.end(body);
  };
  if (request.headers.host !== `127.0.0.1:${server.address().port}`) return send(403, "Unknown host");
  if (request.method !== "GET") return send(405, "Use GET");
  const path = request.url.split("?")[0];
  try {
    if (path === "/catalog.json") return send(200, JSON.stringify(await loadCatalog()), "application/json");
    if (!files.has(path)) return send(404, "Page not found");
    const [name, type] = files.get(path);
    send(200, await readFile(new URL(name, import.meta.url)), type);
  } catch (error) {
    console.error(error.message);
    send(502, "Unable to load the demo. Check your connection and try again.");
  }
});

server.listen(0, "127.0.0.1", () => {
  console.log(`Open http://127.0.0.1:${server.address().port}/ in your browser. Press Ctrl+C to stop.`);
});

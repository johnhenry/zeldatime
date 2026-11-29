// Render the router's not-found response once and save it as dist/client/404.html.
import { writeFile } from "node:fs/promises";
import handler from "../dist/server/server.js";

const res = await handler.fetch(new Request("http://localhost/__not-found__"));
if (res.status !== 404) throw new Error(`expected 404, got ${res.status}`);
await writeFile(new URL("../dist/client/404.html", import.meta.url), await res.text());
console.log("wrote dist/client/404.html");

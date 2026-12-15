// Actualiza openapi/openapi-v1.json desde la API publicada (o desde un fichero local) y regenera.
// Uso: node scripts/sync-spec.mjs [url-o-ruta]
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const source = process.argv[2] ?? "https://api.nexional.com/v1/openapi.json";
const text = /^https?:\/\//.test(source) ? await (await fetch(source)).text() : readFileSync(source, "utf8");
const spec = JSON.parse(text);
if (!spec.openapi || !spec.paths) throw new Error(`${source} no parece un OpenAPI`);
writeFileSync(new URL("../openapi/openapi-v1.json", import.meta.url), JSON.stringify(spec, null, 2) + "\n");
execFileSync(process.execPath, [new URL("./generate.mjs", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1")], { stdio: "inherit" });

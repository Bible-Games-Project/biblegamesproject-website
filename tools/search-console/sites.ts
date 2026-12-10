// Lists the Search Console properties the web-stats service account can read: `bun tools/search-console/sites.ts`.
import { api } from "./auth";
const r = await api("webmasters/v3/sites");
console.log(r.status, JSON.stringify(r.json, null, 1));

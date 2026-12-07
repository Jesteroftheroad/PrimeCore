import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const config = defineCloudflareConfig();

// `npm run build` runs the OpenNext build (needed by `wrangler deploy` / Workers Builds).
// OpenNext itself calls this command to run the underlying Next.js build, avoiding recursion.
export default { ...config, buildCommand: "npm run build:next" };

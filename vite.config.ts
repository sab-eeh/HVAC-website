// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Old URLs from the previous WordPress site, sent permanently (301) to the matching new page
// so links and Google rankings that pointed at the old pages are not lost.
const oldPages: Record<string, string> = {
  "/furnace": "/hvac/furnaces",
  "/furnaces": "/hvac/furnaces",
  "/heating": "/hvac/furnaces",
  "/air-conditioning": "/hvac/air-conditioners",
  "/air-conditioner": "/hvac/air-conditioners",
  "/ac-repair": "/hvac/air-conditioners",
  "/heat-pump": "/hvac/heat-pumps-ductwork",
  "/heat-pumps": "/hvac/heat-pumps-ductwork",
  "/thermostat": "/hvac/thermostats",
  "/commercial-refrigeration": "/refrigeration",
  "/refrigeration-services": "/refrigeration",
  "/walk-in-cooler": "/refrigeration/walk-in-coolers",
  "/appliance-repair": "/high-end-appliances",
  "/about-us": "/about",
  "/contact-us": "/contact",
  "/services": "/hvac",
};
const redirectRules = Object.fromEntries(
  Object.entries(oldPages).flatMap(([from, to]) => [
    [from, { redirect: { to, status: 301 } }],
    [`${from}/**`, { redirect: { to, status: 301 } }],
  ]),
);

export default defineConfig({
  nitro: {
    preset: "vercel",
    routeRules: redirectRules,
    vercel: {
      config: {
        // Daily blog import from the Soro RSS feed (13:17 UTC = morning in Illinois).
        // Vercel calls this path with "Authorization: Bearer $CRON_SECRET".
        crons: [{ path: "/api/blog/sync", schedule: "17 13 * * *" }],
      },
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});

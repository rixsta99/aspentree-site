// Copies build/index.html to every client-side route and to 404.html so GitHub Pages
// serves the app for deep links (e.g. /panther) instead of its own 404 page.
const fs = require("fs");
const path = require("path");

const ROUTES = ["panther", "demos"];
const build = path.resolve(__dirname, "..", "build");
const index = path.join(build, "index.html");

for (const route of ROUTES) {
  const dir = path.join(build, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(index, path.join(dir, "index.html"));
}
fs.copyFileSync(index, path.join(build, "404.html"));

console.log(`postbuild: copied index.html to ${ROUTES.map((r) => `/${r}/`).join(", ")} and 404.html`);

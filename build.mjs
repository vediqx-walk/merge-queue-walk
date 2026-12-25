// Copies site/ to dist/ and writes the page's settings into its scripts.
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { checkout } from "./checkout.mjs";
import { settings } from "./settings.mjs";

// Only these two reach the browser.
const shown = ({ label, currency }) => ({ label, currency });

rmSync("dist", { recursive: true, force: true });
cpSync("site", "dist", { recursive: true });
writeFileSync("dist/app.js", readFileSync("site/app.js", "utf8").replace("__SETTINGS__", () => JSON.stringify(settings)));
writeFileSync("dist/checkout.js", readFileSync("site/checkout.js", "utf8").replace("__CHECKOUT__", () => JSON.stringify(shown(checkout))));

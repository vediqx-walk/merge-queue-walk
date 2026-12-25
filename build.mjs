// Copies site/ to dist/ and writes the page's settings into its script.
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { settings } from "./settings.mjs";

rmSync("dist", { recursive: true, force: true });
cpSync("site", "dist", { recursive: true });
writeFileSync("dist/app.js", readFileSync("site/app.js", "utf8").replace("__SETTINGS__", () => JSON.stringify(settings)));

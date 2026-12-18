import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

const templatePath = path.join(distDir, "index.html");
const serverEntryPath = path.join(ssrDir, "entry-server.js");

const template = fs.readFileSync(templatePath, "utf-8");
const { render } = await import(pathToFileURL(serverEntryPath).href);

const appHtml = render("/sonkarsonu/");
const finalHtml = template.replace("<!--app-html-->", appHtml);

fs.writeFileSync(templatePath, finalHtml, "utf-8");
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log("Prerendered dist/index.html successfully.");

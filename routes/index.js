import { Router } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const routeFiles = fs
  .readdirSync(__dirname)
  .filter((file) => file.endsWith("Routes.js") && file !== "index.js");

for (const file of routeFiles) {
  const mod = await import(pathToFileURL(path.join(__dirname, file)));
  const basePath = "/" + file.replace(/Routes\.js$/, "").toLowerCase();
  router.use(basePath, mod.default);
}

export default router;

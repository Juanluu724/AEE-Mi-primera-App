import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const modelFiles = fs
  .readdirSync(__dirname)
  .filter(
    (file) =>
      file.endsWith(".js") && file !== "index.js" && file !== "init-models.js"
  );

for (const file of modelFiles) {
  await import(pathToFileURL(path.join(__dirname, file)));
}

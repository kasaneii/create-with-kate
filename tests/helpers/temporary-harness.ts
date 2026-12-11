import fs from "node:fs";
import path from "node:path";

// Creates a local validation route only for dev tests, never for production builds.
export default function setup() {
  if (process.env.PW_SERVER_MODE === "production") return;
  const root = process.cwd();
  const directory = path.resolve(root, "src/app/foundation-validation");
  const file = path.join(directory, "page.tsx");
  if (!directory.startsWith(path.resolve(root, "src/app") + path.sep)) throw new Error("Unsafe harness path");
  if (fs.existsSync(directory)) throw new Error("Refusing to overwrite an existing harness route");
  const content = 'export { default } from "../../../tests/fixtures/scroll-harness";\n';
  fs.mkdirSync(directory);
  fs.writeFileSync(file, content);
  return () => {
    if (fs.readFileSync(file, "utf8") !== content) throw new Error("Harness changed; refusing cleanup");
    fs.unlinkSync(file);
    fs.rmdirSync(directory); // Nonrecursive; refuses unexpected files.
  };
}

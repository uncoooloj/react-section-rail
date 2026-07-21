import { copyFileSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "tsup"

const root = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom"],
  onSuccess: async () => {
    const outDir = join(root, "dist")
    mkdirSync(outDir, { recursive: true })
    copyFileSync(join(root, "src/styles.css"), join(outDir, "styles.css"))
  },
})

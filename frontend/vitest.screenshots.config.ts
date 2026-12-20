// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "vitest/config";

// The pictures of the user guide (scripts/screenshots.sh). It is not part of any test run.
export default defineConfig({
  test: {
    environment: "node",
    include: ["e2e/screenshots/**/*.shot.ts"],
    testTimeout: 120_000,
    hookTimeout: 30_000,
    fileParallelism: false,
  },
});

import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "vocabulary-trainer",
    compatibilityDate: "2026-12-14",
    workersDev: true,
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});

import { defineConfig } from "cf/config";

const productionDomain = "v4ri.xyz";
const productionWorkerName = "v4ri-music";
const stagingWorkerName = "v4ri-music-staging";
const compatibilityDate = "2026-08-14";

export default defineConfig(({ mode }) => {
  const isStaging = mode === "staging";
  return {
    worker: {
      name: isStaging ? stagingWorkerName : productionWorkerName,
      compatibilityDate,
      compatibilityFlags: ["nodejs_compat"],
      domains: isStaging ? [] : [productionDomain],
      workersDev: isStaging,
      previewUrls: true,
      observability: { enabled: true },
    },
  };
});

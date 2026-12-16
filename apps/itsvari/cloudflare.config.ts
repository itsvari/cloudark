import { defineConfig } from "cf/config";

const productionDomain = "itsvari.com";
const productionWorkerName = "itsvari-com-website";
const stagingWorkerName = "itsvari-com-website-staging";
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

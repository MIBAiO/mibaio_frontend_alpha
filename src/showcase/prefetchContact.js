let prefetch;

export default function prefetchContact() {
  if (!import.meta.env.PROD || navigator.connection?.saveData) return;

  prefetch ??= fetch("/asset-manifest.json")
    .then((response) => response.ok ? response.json() : null)
    .then((manifest) => {
      if (!manifest) return;
      const entries = ["src/legacyAssets.js", "src/LegacyApp.js"];
      for (const entry of entries) {
        const chunk = manifest[entry];
        if (!chunk) continue;
        for (const file of [chunk.file, ...(chunk.css ?? [])]) {
          const link = document.createElement("link");
          link.rel = "prefetch";
          link.href = `/${file}`;
          document.head.append(link);
        }
      }
    })
    .catch(() => { prefetch = undefined; });
}

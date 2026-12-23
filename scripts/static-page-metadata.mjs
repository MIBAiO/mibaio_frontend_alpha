import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { publicPages, siteOrigin } from "../src/publicPages.mjs";

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function withMetadata(html, { title, description, canonical, robots }) {
  const escapedTitle = escapeHtml(title);
  const escapedDescription = escapeHtml(description);
  return html
    .replace(/<title>.*?<\/title>/, () => "<title>" + escapedTitle + "</title>")
    .replace(/<link rel="canonical" href="[^"]*">/, () => canonical ? '<link rel="canonical" href="' + canonical + '">' : "")
    .replace(/(<meta name="robots" content=")[^"]*/, (_, prefix) => prefix + robots)
    .replace(/(<meta (?:name|property)="(?:description|og:description)" content=")[^"]*/g, (_, prefix) => prefix + escapedDescription)
    .replace(/(<meta property="og:title" content=")[^"]*/, (_, prefix) => prefix + escapedTitle)
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, prefix) => prefix + canonical);
}

export function staticPageMetadata() {
  let outputDirectory;
  return {
    name: "static-page-metadata",
    apply: "build",
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir);
    },
    writeBundle: {
      order: "post",
      async handler() {
        const templatePath = join(outputDirectory, "index.html");
        const template = await readFile(templatePath, "utf8");
        const pageDirectory = join(outputDirectory, "_pages");
        await mkdir(pageDirectory, { recursive: true });
        await Promise.all([
          // Keep the original source archives in the workspace but out of the web root.
          rm(join(outputDirectory, "lhz83a7a3spmyt22ryi8.zip"), { force: true }),
          rm(join(outputDirectory, "images", "aboutusimages.zip"), { force: true }),
          ...publicPages.map(([path, name, description]) => {
            const html = withMetadata(template, {
              title: name + " | MIBAiO", description, canonical: siteOrigin + path, robots: "index,follow",
            });
            const file = path === "/" ? templatePath : join(pageDirectory, path.slice(1) + ".html");
            return writeFile(file, html);
          }),
          writeFile(join(pageDirectory, "services.html"), withMetadata(template, {
            title: "Online services | MIBAiO", description: "", canonical: "", robots: "noindex,follow",
          })),
        ]);
      },
    },
  };
}

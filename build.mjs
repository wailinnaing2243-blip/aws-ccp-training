import { build } from "esbuild";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";

const outdir = process.argv.includes("--in-place") ? "." : "dist";
const pages = [
  {
    entry: "course",
    file: "index.html",
    lang: "my",
    title: "AWS Acadamy — CLF-C02",
    description:
      "CLF-C02 AWS Certified Cloud Practitioner ကို မြန်မာဘာသာဖြင့် အခန်းလိုက်သင်ယူရန်",
  },
  {
    entry: "exam",
    file: "AWS-CCP-Mock-Exam.html",
    lang: "en",
    title: "AWS CCP Mock Exam · CloudStudy",
  },
];

await build({
  entryPoints: pages.map(({ entry }) => `src/${entry}.jsx`),
  outdir: join(outdir, "assets"),
  bundle: true,
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
});

for (const { entry, file, lang, title, description } of pages) {
  await writeFile(
    join(outdir, file),
    `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${description ? `<meta name="description" content="${description}">` : ""}
  <title>${title}</title>
  <link rel="stylesheet" href="assets/${entry}.css">
  <script defer src="assets/${entry}.js"></script>
</head>
<body><div id="root"></div></body>
</html>
`,
  );
}

import { cp, mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL(".", import.meta.url));
const source = resolve(process.argv[2] ?? join(project, "../public/prior-defendify"));
const output = join(project, "dist");
const home = "https://defendify.erwinpalavecino.com/";
const maxBytes = 25 * 1024 * 1024;
const sequences = {
  frames_1_desktop: 147,
  frames_1_mobile: 147,
  frames_2_desktop: 168,
  frames_2_mobile: 168,
};
const staticFiles = ["index.html", "styles.css", "main.js", "brand-refinement.css", "consultation.css", "consultation.js"];
let largest = 0;
let frameCount = 0;

async function checkSize(file) {
  const info = await stat(file);
  if (!info.isFile() || info.size === 0 || info.size > maxBytes) {
    throw new Error(`Invalid file or size exceeds 25 MiB: ${file}`);
  }
  largest = Math.max(largest, info.size);
}

for (const name of staticFiles) await checkSize(join(source, name));
for (const [directory, count] of Object.entries(sequences)) {
  const folder = join(source, directory);
  const files = await readdir(folder);
  if (files.length !== count) throw new Error(`Unexpected frame count in ${directory}`);
  for (let frame = 1; frame <= count; frame++) {
    await checkSize(join(folder, `ezgif-frame-${String(frame).padStart(3, "0")}.jpg`));
    frameCount++;
  }
}

const original = await readFile(join(source, "index.html"), "utf8");
const guard = '<meta name="robots" content="noindex, nofollow">';
if (!original.includes(guard)) throw new Error("Expected the approved local preview HTML");
const title = "Defendify AI | Ethical Hacking, Offensive Security y vCISO";
const description = "Consultora boutique internacional de ciberseguridad de Erwin Palavecino Ventures. Ethical Hacking, Offensive Security y vCISO para empresas en Chile, Paraguay y República Dominicana.";
const html = original
  .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
  .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${description}">`)
  .replace(guard, [
    '<meta name="robots" content="index, follow">',
    `<link rel="canonical" href="${home}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="es_CL">',
    '<meta property="og:site_name" content="Defendify AI">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${home}">`,
  ].join("\n  "));

const stale = await readdir(output).catch((error) => {
  if (error.code !== "ENOENT") throw error;
  return [];
});
const expected = new Set([...staticFiles, ...Object.keys(sequences), "robots.txt", "sitemap.xml", "_routes.json"]);
if (stale.some((name) => !expected.has(name))) throw new Error("Unexpected files in dist; move them before preparing");
await mkdir(output, { recursive: true });
for (const name of [...staticFiles.slice(1), ...Object.keys(sequences)]) {
  await cp(join(source, name), join(output, name), { recursive: true });
}
await writeFile(join(output, "index.html"), html);
await writeFile(join(output, "_routes.json"), JSON.stringify({ version: 1, include: ["/api/contact"], exclude: [] }));
await writeFile(join(output, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${home}sitemap.xml\n`);
await writeFile(join(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${home}</loc></url></urlset>\n`);
console.log(`Prepared ${output}: ${frameCount} frames; largest source file ${largest} bytes.`);

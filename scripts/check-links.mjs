/**
 * After `npm run build`, scan out/ HTML for broken internal hrefs.
 * Ignores external, mailto, tel, wa.me, and hash-only links.
 */
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");

if (!fs.existsSync(OUT)) {
  console.error("Missing out/ — run `npm run build` first.");
  process.exit(1);
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

function normalizeHref(href) {
  let h = href.trim();
  if (!h || h.startsWith("#")) return null;
  if (/^(https?:|mailto:|tel:|whatsapp:)/i.test(h)) return null;
  if (h.includes("wa.me")) return null;
  // strip hash/query for file existence
  h = h.split("#")[0].split("?")[0];
  if (!h || h.startsWith("//")) return null;
  if (!h.startsWith("/")) return null;
  return h;
}

function resolveTarget(href) {
  // trailingSlash: true → /designs/ → out/designs/index.html
  let p = href;
  if (p.endsWith("/")) p = p.slice(0, -1);
  if (!p) p = "/index";
  const candidates = [
    path.join(OUT, p.slice(1), "index.html"),
    path.join(OUT, `${p.slice(1)}.html`),
    path.join(OUT, p.slice(1)),
  ];
  return candidates.some((c) => fs.existsSync(c));
}

const htmlFiles = walk(OUT);
const broken = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const relPage = path.relative(OUT, file).replace(/\\/g, "/");
  const re = /href=["']([^"']+)["']/gi;
  let m;
  while ((m = re.exec(html))) {
    const raw = m[1];
    const href = normalizeHref(raw);
    if (!href) continue;
    if (!resolveTarget(href)) {
      broken.push({ page: relPage, href: raw });
    }
  }
}

if (broken.length === 0) {
  console.log(`check-links: OK — scanned ${htmlFiles.length} HTML files, no broken internal links.`);
  process.exit(0);
}

console.error(`check-links: ${broken.length} broken link(s):\n`);
for (const b of broken) {
  console.error(`  ${b.page}  →  ${b.href}`);
}
process.exit(1);

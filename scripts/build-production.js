const fs = require("fs");
const crypto = require("crypto");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const outputDir = path.join(rootDir, "production");

const files = [
  "robots.txt",
  "sitemap.xml",
  "site.webmanifest",
  "favicon.ico",
  "favicon-16x16.png",
  "favicon-32x32.png",
  "apple-touch-icon.png",
  "android-chrome-192x192.png",
  "android-chrome-512x512.png",
  "logo-cropped.webp",
  "logo-cropped.jpg",
  "data/contact.json",
];

function getContentHash(filePath) {
  return crypto
    .createHash("sha256")
    .update(fs.readFileSync(filePath))
    .digest("hex")
    .slice(0, 10);
}

function copyFile(relativePath) {
  const source = path.join(rootDir, relativePath);
  const destination = path.join(outputDir, relativePath);

  if (!fs.existsSync(source)) {
    throw new Error(`Missing production asset: ${relativePath}`);
  }

  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

function writeHtmlFile(fileName, assetPaths) {
  const source = path.join(rootDir, fileName);
  const destination = path.join(outputDir, fileName);

  if (!fs.existsSync(source)) {
    throw new Error(`Missing HTML file: ${fileName}`);
  }

  const html = fs
    .readFileSync(source, "utf8")
    .replaceAll("dist/styles.css", assetPaths.styles)
    .replaceAll("dist/script.min.js", assetPaths.script);

  fs.writeFileSync(destination, html);
}

function copyDirectory(relativePath) {
  const source = path.join(rootDir, relativePath);
  const destination = path.join(outputDir, relativePath);

  if (!fs.existsSync(source)) {
    return;
  }

  fs.cpSync(source, destination, {
    recursive: true,
    filter: (sourcePath) => !path.basename(sourcePath).startsWith("."),
  });
}

function writeCacheConfigFiles() {
  fs.writeFileSync(
    path.join(outputDir, "_headers"),
    [
      "/*.html",
      "  Cache-Control: no-cache",
      "/",
      "  Cache-Control: no-cache",
      "/dist/*",
      "  Cache-Control: public, max-age=31536000, immutable",
      "/assets/*",
      "  Cache-Control: public, max-age=31536000, immutable",
      "/favicon*",
      "  Cache-Control: public, max-age=31536000, immutable",
      "/android-chrome-*.png",
      "  Cache-Control: public, max-age=31536000, immutable",
      "/apple-touch-icon.png",
      "  Cache-Control: public, max-age=31536000, immutable",
      "/data/contact.json",
      "  Cache-Control: public, max-age=3600",
      "/robots.txt",
      "  Cache-Control: public, max-age=86400",
      "/sitemap.xml",
      "  Cache-Control: public, max-age=86400",
      "",
    ].join("\n"),
  );

  fs.writeFileSync(
    path.join(outputDir, ".htaccess"),
    [
      '<FilesMatch "\\.(html)$">',
      '  Header set Cache-Control "no-cache"',
      "</FilesMatch>",
      "",
      '<FilesMatch "\\.(css|js|jpg|jpeg|png|webp|ico|svg|woff2)$">',
      '  Header set Cache-Control "public, max-age=31536000, immutable"',
      "</FilesMatch>",
      "",
      '<Files "contact.json">',
      '  Header set Cache-Control "public, max-age=3600"',
      "</Files>",
      "",
      '<FilesMatch "\\.(xml|txt)$">',
      '  Header set Cache-Control "public, max-age=86400"',
      "</FilesMatch>",
      "",
    ].join("\n"),
  );
}

fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });

const stylesSource = path.join(rootDir, "dist/styles.css");
const scriptSource = path.join(rootDir, "dist/script.min.js");
const stylesFileName = `styles.${getContentHash(stylesSource)}.css`;
const scriptFileName = `script.${getContentHash(scriptSource)}.min.js`;
const assetPaths = {
  styles: `dist/${stylesFileName}`,
  script: `dist/${scriptFileName}`,
};

fs.mkdirSync(path.join(outputDir, "dist"), { recursive: true });
fs.copyFileSync(stylesSource, path.join(outputDir, assetPaths.styles));
fs.copyFileSync(scriptSource, path.join(outputDir, assetPaths.script));

fs.readdirSync(rootDir)
  .filter((file) => file.endsWith(".html"))
  .forEach((file) => writeHtmlFile(file, assetPaths));
files.forEach(copyFile);
copyDirectory("assets");
writeCacheConfigFiles();

console.log(`Production files are ready in ${path.relative(rootDir, outputDir)}/`);

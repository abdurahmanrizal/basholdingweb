const fs = require("fs");
const http = require("http");
const path = require("path");

const port = 3002;
const host = "127.0.0.1";
const rootDir = path.resolve(__dirname, "..");

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8",
};

function getCacheControl(filePath) {
  const normalizedPath = filePath.replaceAll(path.sep, "/");
  const extension = path.extname(filePath);

  if (extension === ".html") {
    return "no-cache";
  }

  if (normalizedPath.endsWith("/data/contact.json")) {
    return "public, max-age=3600";
  }

  if ([".css", ".js", ".jpg", ".jpeg", ".png", ".webp", ".ico", ".svg", ".woff2"].includes(extension)) {
    return "public, max-age=31536000, immutable";
  }

  if ([".xml", ".txt", ".webmanifest"].includes(extension)) {
    return "public, max-age=86400";
  }

  return "no-cache";
}

function resolveRequestPath(url) {
  const requestUrl = new URL(url, `http://${host}:${port}`);
  const pathname = decodeURIComponent(requestUrl.pathname);
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = path.normalize(path.join(rootDir, requestedPath));

  if (!filePath.startsWith(rootDir)) {
    return null;
  }

  return filePath;
}

const server = http.createServer((request, response) => {
  const filePath = resolveRequestPath(request.url);

  if (!filePath) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500, {
        "Content-Type": "text/plain; charset=utf-8",
      });
      response.end(error.code === "ENOENT" ? "Not found" : "Server error");
      return;
    }

    response.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": getCacheControl(filePath),
    });
    response.end(content);
  });
});

server.listen(port, host, () => {
  console.log(`PT BAS landing page running at http://localhost:${port}`);
});

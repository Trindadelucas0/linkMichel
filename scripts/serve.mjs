import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const host = "127.0.0.1";
const port = Number(process.env.PORT ?? 4173);
const root = resolve(import.meta.dirname, "..");

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".webp": "image/webp",
};

function resolvePublicFile(pathname) {
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const filePath = resolve(root, `.${requestedPath}`);
  const isInsideRoot = filePath === root || filePath.startsWith(`${root}${sep}`);

  if (!isInsideRoot) return null;

  try {
    const stats = statSync(filePath);

    if (stats.isFile()) return filePath;

    if (stats.isDirectory()) {
      const directoryIndex = resolve(filePath, "index.html");
      return statSync(directoryIndex).isFile() ? directoryIndex : null;
    }

    return null;
  } catch {
    return null;
  }
}

const server = createServer((request, response) => {
  const pathname = new URL(request.url ?? "/", `http://${host}`).pathname;
  const requestedFile = resolvePublicFile(decodeURIComponent(pathname));
  const filePath = requestedFile ?? resolve(root, "404.html");

  response.statusCode = requestedFile ? 200 : 404;
  response.setHeader("Content-Type", contentTypes[extname(filePath)] ?? "application/octet-stream");
  response.setHeader("Cache-Control", "no-store");
  createReadStream(filePath).pipe(response);
});

server.listen(port, host, () => {
  console.log(`Michel Investidor disponível em http://${host}:${port}`);
});

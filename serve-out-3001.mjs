import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("./out/", import.meta.url));
const types = new Map([
  [".html", "text/html; charset=utf-8"], [".js", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"], [".json", "application/json; charset=utf-8"],
  [".png", "image/png"], [".jpg", "image/jpeg"], [".jpeg", "image/jpeg"],
  [".svg", "image/svg+xml"], [".webp", "image/webp"], [".avif", "image/avif"],
  [".ico", "image/x-icon"], [".woff", "font/woff"], [".woff2", "font/woff2"]
]);

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", "http://127.0.0.1:3001");
    let filePath = normalize(join(root, decodeURIComponent(url.pathname)));
    if (!filePath.startsWith(normalize(root))) throw new Error("bad path");
    let s;
    try { s = await stat(filePath); } catch { s = null; }
    if (!s || s.isDirectory()) filePath = join(filePath, "index.html");
    await stat(filePath);
    res.setHeader("Content-Type", types.get(extname(filePath).toLowerCase()) || "application/octet-stream");
    createReadStream(filePath).pipe(res);
  } catch {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(await readFile(join(root, "404.html"), "utf8").catch(() => "Not found"));
  }
});

server.listen(3001, "127.0.0.1", () => console.log("Serving http://127.0.0.1:3001/"));

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.SERVER_PORT || process.env.PORT || 3000);
const HOST = "0.0.0.0";
const DATA_DIR = path.join(__dirname, "data", "worlds");
const MAX_BODY = 8 * 1024 * 1024;

fs.mkdirSync(DATA_DIR, { recursive: true });

function send(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, PUT, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(body);
}

function safeName(value) {
  return String(value || "world")
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .slice(0, 48) || "world";
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", chunk => {
      raw += chunk;
      if (raw.length > MAX_BODY) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try { resolve(JSON.parse(raw || "{}")); }
      catch { reject(new Error("INVALID_JSON")); }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, PUT, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    return res.end();
  }

  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
    return send(res, 200, {
      ok: true,
      service: "AURA CRAFT Server",
      status: "online",
      port: PORT,
      timestamp: new Date().toISOString()
    });
  }

  if (req.method === "GET" && url.pathname === "/api/worlds") {
    const worlds = fs.readdirSync(DATA_DIR)
      .filter(name => name.endsWith(".json"))
      .map(name => name.slice(0, -5));
    return send(res, 200, { ok: true, worlds });
  }

  const match = url.pathname.match(/^\/api\/worlds\/([^/]+)$/);
  if (match && req.method === "GET") {
    const name = safeName(decodeURIComponent(match[1]));
    const file = path.join(DATA_DIR, `${name}.json`);
    if (!fs.existsSync(file)) return send(res, 404, { ok: false, error: "WORLD_NOT_FOUND" });
    try {
      return send(res, 200, { ok: true, world: JSON.parse(fs.readFileSync(file, "utf8")) });
    } catch {
      return send(res, 500, { ok: false, error: "WORLD_DATA_INVALID" });
    }
  }

  if (match && (req.method === "PUT" || req.method === "POST")) {
    try {
      const name = safeName(decodeURIComponent(match[1]));
      const payload = await readBody(req);
      if (!payload || typeof payload !== "object" || !Array.isArray(payload.blocks)) {
        return send(res, 400, { ok: false, error: "INVALID_WORLD_FORMAT" });
      }
      const file = path.join(DATA_DIR, `${name}.json`);
      const temp = `${file}.tmp`;
      fs.writeFileSync(temp, JSON.stringify(payload));
      fs.renameSync(temp, file);
      return send(res, 200, { ok: true, saved: name });
    } catch (err) {
      const status = err.message === "BODY_TOO_LARGE" ? 413 : 400;
      return send(res, status, { ok: false, error: err.message || "SAVE_FAILED" });
    }
  }

  return send(res, 404, { ok: false, error: "NOT_FOUND" });
});

server.listen(PORT, HOST, () => {
  console.log(`AURA CRAFT server listening on ${HOST}:${PORT}`);
});

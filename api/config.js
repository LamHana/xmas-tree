import { readConfig, writeConfig, toPublic, isHexColor, sameOrigin } from "./_blob.js";

export default async function handler(req, res) {
  try {
    if (req.method === "GET") {
      const { cfg, photos, songs } = await readConfig();
      await writeConfig(cfg);
      return res.status(200).json(toPublic(cfg, photos, songs));
    }

    if (req.method === "POST") {
      if (!sameOrigin(req)) return res.status(403).json({ error: "Forbidden" });
      const body = req.body || {};
      const { cfg, photos, songs } = await readConfig();

      for (const k of ["recipient", "wish", "signature"])
        if (typeof body[k] === "string") cfg[k] = body[k].slice(0, 500);
      if (isHexColor(body.leafColor)) cfg.leafColor = body.leafColor;

      if (body.music === "") {
        cfg.music = "";
      } else if (typeof body.music === "string") {
        const legacy = body.music.match(/^assets\/music\/(.+)$/);
        const name = legacy ? legacy[1] : songs.find((s) => s.url === body.music)?.name;
        if (name && songs.some((s) => s.name === name)) cfg.music = name;
      }

      if (Array.isArray(body.photos)) {
        const byUrl = new Map(photos.map((p) => [p.url, p.name]));
        const order = body.photos.map((u) => byUrl.get(u)).filter(Boolean);
        const rest = photos.map((p) => p.name).filter((n) => !order.includes(n));
        cfg.photos = [...order, ...rest];
      }

      await writeConfig(cfg);
      return res.status(200).json(toPublic(cfg, photos, songs));
    }

    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || "Lỗi server" });
  }
}

// Shared helpers cho api/config.js, api/photos.js, api/music.js, api/upload.js
// Lưu trữ ảnh/nhạc trên Vercel Blob (thay fs cục bộ của server.js, vì serverless
// không ghi file bền vững). File này bắt đầu bằng "_" nên Vercel không coi là route.
import { put, del, list, head } from "@vercel/blob";

export const PHOTO_EXT = [".jpg", ".jpeg", ".png", ".webp", ".gif"];
export const MUSIC_EXT = [".mp3", ".m4a", ".ogg", ".wav", ".aac"];

const DEFAULT_CONFIG = {
  recipient: "You",
  wish: "Wishing you a warm and joyful Christmas.",
  signature: "— With love",
  leafColor: "#20c268",
  music: "",
  photos: [],
};

export const isHexColor = (v) => typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v);

// Chỉ giữ basename + đúng đuôi file cho phép (chặn path traversal khi xoá).
export function cleanName(raw, exts) {
  const base = String(raw || "").split(/[/\\]/).pop() || "";
  const m = base.match(/\.[^.]+$/);
  const ext = m ? m[0].toLowerCase() : "";
  return exts.includes(ext) ? base : null;
}

async function listPrefix(prefix) {
  const { blobs } = await list({ prefix });
  return blobs.map((b) => ({ name: b.pathname.slice(prefix.length), url: b.url }));
}

export const listPhotos = () => listPrefix("photos/");
export async function listSongs() {
  return (await listPrefix("music/")).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
}

// Đọc config.json trên Blob + đối chiếu với ảnh/nhạc thực tế đang có.
export async function readConfig() {
  let saved = {};
  try {
    const h = await head("config.json");
    saved = await (await fetch(h.url, { cache: "no-store" })).json();
  } catch {}

  const cfg = { ...DEFAULT_CONFIG };
  for (const k of ["recipient", "wish", "signature"])
    if (typeof saved[k] === "string") cfg[k] = saved[k].slice(0, 500);
  if (isHexColor(saved.leafColor)) cfg.leafColor = saved.leafColor;

  const photos = await listPhotos();
  const names = photos.map((p) => p.name);
  const savedOrder = Array.isArray(saved.photos) ? saved.photos.filter((n) => names.includes(n)) : [];
  const added = names.filter((n) => !savedOrder.includes(n));
  cfg.photos = [...savedOrder, ...added];

  const songs = await listSongs();
  cfg.music = songs.some((s) => s.name === saved.music) ? saved.music : songs[0]?.name || "";

  return { cfg, photos, songs };
}

export async function writeConfig(cfg) {
  await put("config.json", JSON.stringify(cfg, null, 2) + "\n", {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json; charset=utf-8",
  });
}

// Map config nội bộ (tên file) -> dạng gửi cho frontend (URL thật, field "songs").
export function toPublic(cfg, photos, songs) {
  const urlOf = (list, name) => list.find((b) => b.name === name)?.url || "";
  return {
    recipient: cfg.recipient,
    wish: cfg.wish,
    signature: cfg.signature,
    leafColor: cfg.leafColor,
    music: cfg.music ? urlOf(songs, cfg.music) : "",
    photos: cfg.photos.map((n) => urlOf(photos, n)).filter(Boolean),
    songs: songs.map((s) => s.name),
    editable: true,
  };
}

export function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  return origin === `https://${req.headers.host}` || origin === `http://${req.headers.host}`;
}

// DELETE /api/photos?name=.. và /api/music?name=.. (upload thật đi qua api/upload.js,
// ở đây chỉ còn việc xoá vì Vercel Function giới hạn payload ~4.5MB, không đủ cho nhạc/ảnh).
export function createDeleteHandler(prefix, exts) {
  return async function handler(req, res) {
    if (req.method !== "DELETE") {
      res.setHeader("Allow", "DELETE");
      return res.status(405).json({ error: "Method not allowed" });
    }
    if (!sameOrigin(req)) return res.status(403).json({ error: "Forbidden" });
    const name = cleanName(req.query.name, exts);
    if (!name) return res.status(400).json({ error: "Tên file không hợp lệ" });
    try {
      await del(prefix + name);
      return res.status(200).json({ ok: true });
    } catch (err) {
      return res.status(500).json({ error: err.message || "Lỗi server" });
    }
  };
}

export { put, del };

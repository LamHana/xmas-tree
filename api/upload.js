// Cấp token để browser upload thẳng lên Vercel Blob (bỏ qua giới hạn ~4.5MB
// body của Vercel Function). Bytes thật không đi qua function này.
import { handleUpload } from "@vercel/blob/client";
import { sameOrigin } from "./_blob.js";

const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MUSIC_TYPES = ["audio/mpeg", "audio/mp4", "audio/x-m4a", "audio/ogg", "audio/wav", "audio/aac"];
const MAX_SIZE = 60 * 1024 * 1024; // 60 MB

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!sameOrigin(req)) return res.status(403).json({ error: "Forbidden" });

  try {
    const jsonResponse = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        const { kind } = JSON.parse(clientPayload || "{}");
        const isMusic = kind === "music" && pathname.startsWith("music/");
        const isPhoto = kind === "photos" && pathname.startsWith("photos/");
        if (!isMusic && !isPhoto) throw new Error("Thư mục không hợp lệ");
        return {
          allowedContentTypes: isMusic ? MUSIC_TYPES : PHOTO_TYPES,
          addRandomSuffix: true,
          maximumSizeInBytes: MAX_SIZE,
        };
      },
    });
    return res.status(200).json(jsonResponse);
  } catch (err) {
    return res.status(400).json({ error: err.message || "Lỗi upload" });
  }
}

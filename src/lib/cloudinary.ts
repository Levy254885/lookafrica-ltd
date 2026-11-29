/**
 * Cloudinary media helpers.
 *
 * Uploads use an UNSIGNED upload preset, so no API secret is ever shipped to the
 * browser. Create the preset in Cloudinary (Settings → Upload → Upload presets)
 * with signing mode "Unsigned" and set:
 *   VITE_CLOUDINARY_CLOUD_NAME
 *   VITE_CLOUDINARY_UPLOAD_PRESET
 * Only signed-in dashboard users reach the upload UI; the preset itself should be
 * restricted to images, a max file size and a fixed folder in Cloudinary.
 */

const CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined;
const PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string | undefined;

export const isCloudinaryConfigured = Boolean(CLOUD && PRESET);

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml", "image/x-icon", "image/vnd.microsoft.icon"];

export type UploadResult = { url: string; publicId: string; width: number; height: number };

export async function uploadImage(file: File, folder = "look-africa"): Promise<UploadResult> {
  if (!isCloudinaryConfigured) {
    throw new Error("Cloudinary is not configured (VITE_CLOUDINARY_CLOUD_NAME / VITE_CLOUDINARY_UPLOAD_PRESET).");
  }
  if (!ALLOWED.includes(file.type)) throw new Error("Unsupported file type. Use JPG, PNG, WebP, GIF, SVG or ICO.");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("File is larger than 8 MB.");

  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", PRESET!);
  body.append("folder", folder);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`, { method: "POST", body });
  if (!res.ok) throw new Error("Upload failed. Check the Cloudinary cloud name and unsigned preset.");
  const json = (await res.json()) as { secure_url: string; public_id: string; width: number; height: number };
  return { url: json.secure_url, publicId: json.public_id, width: json.width, height: json.height };
}

/**
 * Adds automatic format/quality (and optional width) to a Cloudinary delivery URL.
 * Any other URL (Unsplash, /public files) is returned untouched.
 */
export function img(url: string | undefined | null, width?: number): string {
  if (!url) return "";
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) return url;
  if (/\/upload\/[^/]*(f_auto|q_auto)/.test(url)) return url;
  const t = ["f_auto", "q_auto", width ? `w_${width}` : null, width ? "c_limit" : null].filter(Boolean).join(",");
  return url.replace("/upload/", `/upload/${t}/`);
}

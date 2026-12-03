// Client-side prep for listing screenshots, mirroring worker/src/lib/uploads.ts.
// Formats the server decodes are sent as-is; any other image the browser can
// decode (AVIF, BMP, ICO, ...) is converted to PNG/JPEG here so it still works.
// Any resolution is accepted: images beyond what Cloudflare Images can process
// are scaled down here first (the server stores at most 2048px anyway).

export const MAX_SCREENSHOT_BYTES = 10 * 1024 * 1024;

// Cloudflare Images input limits.
const SERVER_MAX_SIDE = 12_000;
const SERVER_MAX_PIXELS = 100_000_000;
// Longest side when we re-encode in the browser; keeps the canvas under
// iOS Safari's ~16.7MP limit and is still 2x what the server stores.
const CONVERT_MAX_SIDE = 4096;

const SERVER_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/heic",
  "image/heif",
  "image/tiff",
]);
const SERVER_EXT = /\.(jpe?g|jfif|png|webp|gif|heic|heif|tiff?)$/i;

export const SCREENSHOT_ACCEPT = [
  "image/*",
  ".jpg,.jpeg,.jfif,.png,.webp,.gif,.heic,.heif,.avif,.tif,.tiff,.bmp",
].join(",");

export const SCREENSHOT_HINT = "Required. JPEG, PNG, WEBP, GIF, HEIC, AVIF, TIFF or BMP, any resolution. Max 10MB.";

export class ScreenshotError extends Error {}

const tooBig = () => new ScreenshotError("Screenshot is larger than 10MB. Please pick a smaller image.");

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality?: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));
}

async function decode(file: File): Promise<ImageBitmap | null> {
  try {
    return await createImageBitmap(file);
  } catch {
    return null;
  }
}

async function convert(file: File, bitmap: ImageBitmap): Promise<File> {
  const scale = Math.min(1, CONVERT_MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  let blob = await canvasToBlob(canvas, "image/png");
  let ext = "png";
  if (!blob || blob.size > MAX_SCREENSHOT_BYTES) {
    blob = await canvasToBlob(canvas, "image/jpeg", 0.9);
    ext = "jpg";
  }
  if (!blob) throw new ScreenshotError("Could not read this image. Please try another file.");
  if (blob.size > MAX_SCREENSHOT_BYTES) throw tooBig();
  const base = file.name.replace(/\.[^.]*$/, "") || "screenshot";
  return new File([blob], `${base}.${ext}`, { type: blob.type });
}

/** Returns a file the server accepts, or throws ScreenshotError with a user-facing message. */
export async function prepareScreenshot(file: File): Promise<File> {
  if (file.size > MAX_SCREENSHOT_BYTES) throw tooBig();
  const serverReadable = SERVER_TYPES.has(file.type.toLowerCase()) || SERVER_EXT.test(file.name);
  if (!serverReadable && file.type && !file.type.startsWith("image/")) {
    throw new ScreenshotError("Please choose an image file.");
  }
  const bitmap = await decode(file);
  if (!bitmap) {
    // e.g. HEIC/TIFF outside Safari: the server can still read these.
    if (serverReadable) return file;
    throw new ScreenshotError("This image format isn't supported. Please use JPEG, PNG or WEBP.");
  }
  const { width, height } = bitmap;
  const oversized = Math.max(width, height) > SERVER_MAX_SIDE || width * height > SERVER_MAX_PIXELS;
  if (serverReadable && !oversized) {
    bitmap.close();
    return file;
  }
  return convert(file, bitmap);
}

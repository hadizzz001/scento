// Cloudinary resizes and re-encodes (AVIF/WebP) on the fly when a transformation
// is inserted right after "/image/upload/". Original uploads are often several MB,
// so always request a copy close to the size it is displayed at.
const UPLOAD = "/image/upload/";

const isCloudinaryImage = (url) =>
  typeof url === "string" && url.includes("res.cloudinary.com") && url.includes(UPLOAD);

// Accepts a URL or an array of URLs (product.img); returns other URLs unchanged.
export function cldUrl(src, width) {
  const url = Array.isArray(src) ? src[0] : src;
  if (!isCloudinaryImage(url)) return url;
  return url.replace(UPLOAD, `${UPLOAD}f_auto,q_auto,c_limit,w_${width}/`);
}

export function cldSrcSet(src, widths) {
  const url = Array.isArray(src) ? src[0] : src;
  if (!isCloudinaryImage(url)) return undefined;
  return widths.map((w) => `${cldUrl(url, w)} ${w}w`).join(", ");
}

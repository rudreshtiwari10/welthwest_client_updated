// Cloudinary serves everything except the site logo (see migration note in
// scripts/uploadToCloudinary.js). f_auto/q_auto let Cloudinary negotiate the
// best format (avif/webp/jpeg) per-browser server-side, so callers don't
// need to hand-roll <picture> sources the way the old local pipeline did.
const CLOUD_NAME = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME || '';

export function cloudinaryUrl(publicId: string, width?: number): string {
  const transforms = ['f_auto', 'q_auto', ...(width ? [`w_${width}`] : [])].join(',');
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms}/${publicId}`;
}

export function cloudinarySrcSet(publicId: string, widths: number[]): string {
  return widths.map((w) => `${cloudinaryUrl(publicId, w)} ${w}w`).join(', ');
}

export function cloudinaryVideoUrl(publicId: string): string {
  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/f_auto,q_auto/${publicId}`;
}

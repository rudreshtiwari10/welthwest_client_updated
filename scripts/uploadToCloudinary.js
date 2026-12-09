// One-time migration: push the handful of images/videos this app actually
// renders up to Cloudinary, so OptimizedImage/videoUrls can serve them via
// Cloudinary transformation URLs instead of shipping them in the repo.
// Run with: node --env-file=.env scripts/uploadToCloudinary.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  console.error('Missing CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET in .env');
  process.exit(1);
}

// The website logo (welthwest-logo.png / WelthWestLogo.png / singlelogo.png)
// is deliberately excluded -- stays local per instruction.
const ASSETS = [
  { file: 'public/images/WC1.png', publicId: 'frontend/wc1', type: 'image' },
  { file: 'public/images/wc2.png', publicId: 'frontend/wc2', type: 'image' },
  { file: 'public/images/wc3.png', publicId: 'frontend/wc3', type: 'image' },
  { file: 'public/images/wc4.png', publicId: 'frontend/wc4', type: 'image' },
  { file: 'public/images/kunal-builds-ai-logo.jpeg', publicId: 'frontend/founder-photo', type: 'image' },
  { file: 'public/images/kunalimage.jpeg', publicId: 'frontend/kunal-team-photo', type: 'image' },
  { file: 'public/images/rudreshimage.png', publicId: 'frontend/rudresh-team-photo', type: 'image' },
  { file: 'public/images/ai-analysis-poster.avif', publicId: 'frontend/ai-analysis-poster', type: 'image' },
  { file: 'public/images/backtesting-poster.avif', publicId: 'frontend/backtesting-poster', type: 'image' },
  { file: 'public/images/welthai-chat-poster.avif', publicId: 'frontend/welthai-chat-poster', type: 'image' },
  { file: 'public/videos/ai-analysis-demo.mp4', publicId: 'frontend/ai-analysis-demo', type: 'video' },
  { file: 'public/videos/backtesting-demo.mp4', publicId: 'frontend/backtesting-demo', type: 'video' },
];

function signParams(params, secret) {
  const toSign = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join('&');
  return crypto.createHash('sha1').update(toSign + secret).digest('hex');
}

async function uploadOne({ file, publicId, type }) {
  const filePath = path.join(__dirname, '..', file);
  if (!fs.existsSync(filePath)) {
    console.warn(`⚠ skipping ${file} -- not found`);
    return null;
  }
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = signParams({ public_id: publicId, timestamp }, CLOUDINARY_API_SECRET);

  const form = new FormData();
  form.append('file', new Blob([fs.readFileSync(filePath)]));
  form.append('public_id', publicId);
  form.append('timestamp', String(timestamp));
  form.append('api_key', CLOUDINARY_API_KEY);
  form.append('signature', signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${type}/upload`, {
    method: 'POST',
    body: form,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Upload failed for ${file}: ${JSON.stringify(data)}`);
  }
  console.log(`✓ ${file} -> ${data.secure_url}`);
  return { ...data, localFile: file };
}

(async () => {
  const results = [];
  for (const asset of ASSETS) {
    const result = await uploadOne(asset);
    if (result) results.push(result);
  }
  fs.writeFileSync(
    path.join(__dirname, 'cloudinary-upload-manifest.json'),
    JSON.stringify(results.map((r) => ({ localFile: r.localFile, publicId: r.public_id, url: r.secure_url, resourceType: r.resource_type })), null, 2),
  );
  console.log(`\nDone. ${results.length}/${ASSETS.length} uploaded. Manifest written to scripts/cloudinary-upload-manifest.json`);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});

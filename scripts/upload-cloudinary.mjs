// One-off uploader: pushes portfolio images to Cloudinary.
// Usage:
//   CLOUDINARY_URL="cloudinary://<key>:<secret>@<cloud>" node scripts/upload-cloudinary.mjs
// Or pass individual envs: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET.
//
// Safe to re-run: existing public_ids are overwritten (overwrite=true).

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

function parseCloudinaryUrl(url) {
  // cloudinary://<api_key>:<api_secret>@<cloud_name>
  const m = url?.match(/^cloudinary:\/\/([^:]+):([^@]+)@([^/]+)/);
  if (!m) return null;
  return { apiKey: m[1], apiSecret: m[2], cloudName: m[3] };
}

const fromUrl = parseCloudinaryUrl(process.env.CLOUDINARY_URL);
const cloudName = process.env.CLOUDINARY_CLOUD_NAME ?? fromUrl?.cloudName;
const apiKey = process.env.CLOUDINARY_API_KEY ?? fromUrl?.apiKey;
const apiSecret = process.env.CLOUDINARY_API_SECRET ?? fromUrl?.apiSecret;

if (!cloudName || !apiKey || !apiSecret) {
  console.error(
    "Missing Cloudinary credentials. Set CLOUDINARY_URL or CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET."
  );
  process.exit(1);
}

const ASSETS = [
  ["public/projects/giulianacovello.png", "portfolio/projects/giulianacovello"],
  ["public/projects/tedi.png", "portfolio/projects/tedi"],
  ["public/projects/movethechain.png", "portfolio/projects/movethechain"],
  ["public/projects/fahse3.png", "portfolio/projects/fahse3"],
  ["public/projects/mindora.png", "portfolio/projects/mindora"],
  ["public/projects/magallanes.png", "portfolio/projects/magallanes"],
  ["public/citypop/car.png", "portfolio/citypop/car"],
  ["public/citypop/palms.png", "portfolio/citypop/palms"],
  ["public/citypop/skyline.png", "portfolio/citypop/skyline"],
];

function signParams(params, secret) {
  // Cloudinary signed-upload spec: sort keys, build k=v&k=v, append secret, SHA1.
  const toSign = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1").update(toSign + secret).digest("hex");
}

async function uploadOne(relPath, publicId) {
  const absPath = resolve(process.cwd(), relPath);
  const bytes = readFileSync(absPath);
  const timestamp = Math.floor(Date.now() / 1000);
  const signed = { overwrite: "true", public_id: publicId, timestamp: String(timestamp) };
  const signature = signParams(signed, apiSecret);

  const form = new FormData();
  form.set("file", new Blob([bytes]), relPath.split("/").pop());
  form.set("api_key", apiKey);
  form.set("timestamp", String(timestamp));
  form.set("public_id", publicId);
  form.set("overwrite", "true");
  form.set("signature", signature);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: form }
  );
  const body = await res.json();
  if (!res.ok) {
    throw new Error(`Upload failed for ${publicId}: ${JSON.stringify(body)}`);
  }
  return body;
}

const results = [];
for (const [relPath, publicId] of ASSETS) {
  process.stdout.write(`Uploading ${relPath} -> ${publicId} ... `);
  try {
    const r = await uploadOne(relPath, publicId);
    console.log(`OK (${r.bytes}B, v${r.version})`);
    results.push({ publicId, secureUrl: r.secure_url, version: r.version });
  } catch (e) {
    console.error(`FAIL: ${e.message}`);
    process.exitCode = 1;
  }
}

console.log("\nSummary:");
for (const r of results) console.log(`  ${r.publicId}  v${r.version}`);

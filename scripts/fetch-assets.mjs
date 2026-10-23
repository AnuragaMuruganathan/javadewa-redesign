// One-off: pull every image + journal post text from the original Wix site.
// Usage: node scripts/fetch-assets.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = "https://javadewaserenity.wixsite.com/healingretreatcenter";
const PAGES = ["", "about-us", "tantra-immersion", "sacred-alchemy", "blank", "instructure", "blog"];
const POSTS = [
  "transform-your-life-with-balinese-healing-retreats",
  "empower-your-journey-women-s-retreat-healing-insights",
  "explore-couples-tantra-retreats-for-deeper-connection",
];
const OUT = path.resolve("public/images/raw");
const UA = { "user-agent": "Mozilla/5.0" };

const get = async (url) => (await fetch(url, { headers: UA })).text();

function images(html) {
  const found = [];
  for (const m of html.matchAll(/<wow-image[^>]*>[\s\S]{0,1500}?<\/wow-image>/g)) {
    const id = m[0].match(/media\/([0-9a-f]+_[0-9a-f]+~mv2\.(?:jpe?g|png|webp))/i)?.[1];
    const alt = m[0].match(/alt="([^"]*)"/)?.[1] ?? "";
    if (id && !found.some((f) => f.id === id)) found.push({ id, alt });
  }
  // Post pages use plain <img> tags
  for (const m of html.matchAll(/<img[^>]*src="[^"]*media\/([0-9a-f]+_[0-9a-f]+~mv2\.(?:jpe?g|png|webp))[^"]*"[^>]*>/gi)) {
    if (!found.some((f) => f.id === m[1])) found.push({ id: m[1], alt: m[0].match(/alt="([^"]*)"/)?.[1] ?? "" });
  }
  return found;
}

function postText(html) {
  const title = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]+>/g, "").trim();
  const blocks = [...html.matchAll(/<(p|h2|h3|li)[^>]*class="[^"]*"[^>]*>([\s\S]*?)<\/\1>/g)]
    .map((m) => ({ tag: m[1], text: m[2].replace(/<[^>]+>/g, "").replace(/&nbsp;|​/g, " ").replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"').trim() }))
    .filter((b) => b.text.length > 1);
  return { title, blocks };
}

await mkdir(OUT, { recursive: true });
const manifest = [];
for (const page of PAGES) {
  const html = await get(`${BASE}/${page}`);
  for (const [i, img] of images(html).entries()) {
    if (manifest.some((m) => m.id === img.id)) continue;
    const ext = img.id.endsWith(".png") ? "png" : "jpg";
    const file = `${page || "home"}-${String(i + 1).padStart(2, "0")}.${ext}`;
    const res = await fetch(`https://static.wixstatic.com/media/${img.id}/v1/fit/w_2200,h_2200,q_88/${file}`, { headers: UA });
    await writeFile(path.join(OUT, file), Buffer.from(await res.arrayBuffer()));
    manifest.push({ page: page || "home", file, ...img });
    console.log(file, img.alt);
  }
}

const posts = [];
for (const slug of POSTS) {
  const html = await get(`${BASE}/post/${slug}`);
  const imgs = images(html).filter((im) => !manifest.some((m) => m.id === im.id));
  const cover = imgs[0];
  if (cover) {
    const file = `post-${posts.length + 1}.jpg`;
    const res = await fetch(`https://static.wixstatic.com/media/${cover.id}/v1/fit/w_1600,h_1600,q_85/${file}`, { headers: UA });
    await writeFile(path.join(OUT, file), Buffer.from(await res.arrayBuffer()));
    manifest.push({ page: "post", file, ...cover });
  }
  posts.push({ slug, ...postText(html), cover: cover ? `post-${posts.length + 1}.jpg` : null });
}

await writeFile(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));
await writeFile(path.join(OUT, "posts.json"), JSON.stringify(posts, null, 2));
console.log(`\n${manifest.length} images, ${posts.length} posts`);

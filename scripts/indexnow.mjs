// Tells Bing and the other IndexNow search engines which pages are new or changed.
// Google does not use IndexNow: request indexing there by hand in Search Console.
// Run AFTER the deploy is live:  node scripts/indexnow.mjs /resources/new-page /solutions/changed-page
// With no arguments it sends every page in the live sitemap. The key is public by design: it only
// proves that the sender controls the site (public/<key>.txt).
const SITE = "https://www.fleetarabia.com";
const KEY = "3d2648a71a173e6d8073fbc4294d7ba3";

const keyFile = await fetch(`${SITE}/${KEY}.txt`);
if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) {
  console.error("The key file is not live yet. Deploy first, then run this again.");
  process.exit(1);
}
let urlList = process.argv.slice(2).map((p) => SITE + p);
if (!urlList.length) {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
}
for (const url of urlList) {
  const { status } = await fetch(url, { redirect: "manual" });
  if (status !== 200) { console.error(`${url} answers ${status}, nothing was sent`); process.exit(1); }
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "www.fleetarabia.com", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow answered ${res.status} for ${urlList.length} page(s)`); // 200 or 202 = accepted
process.exit(res.ok ? 0 : 1);

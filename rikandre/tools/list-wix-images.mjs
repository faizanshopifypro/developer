import https from 'node:https';

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          get(res.headers.location).then(resolve, reject);
          return;
        }
        let data = '';
        res.setEncoding('utf8');
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => resolve(data));
      })
      .on('error', reject);
  });
}

const html = await get('https://www.rikandre.media/');
const urls = [...html.matchAll(/https:\/\/static\.wixstatic\.com\/media\/[^"'\\\s)]+/g)].map(
  (m) => m[0]
);
const uniq = [...new Set(urls)];
console.log('count', uniq.length);
for (const u of uniq) console.log(u);

// Also dump og:image and any relative media paths
const og = html.match(/property="og:image" content="([^"]+)"/);
if (og) console.log('og:', og[1]);

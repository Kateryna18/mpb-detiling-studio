const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://tenetdetailing.com.ua';

const lastmod = new Date().toISOString().split('T')[0];

const pages = [
  { loc: '/', changefreq: 'weekly', priority: '1.0' },
  { loc: '/services.html', changefreq: 'weekly', priority: '0.8' },
];

const urls = pages
  .map(
    (page) => `  <url>
    <loc>${BASE_URL}${page.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const distDir = path.join(__dirname, '..', 'dist');
fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);

console.log(`sitemap.xml generated (lastmod=${lastmod}, ${pages.length} URLs)`);

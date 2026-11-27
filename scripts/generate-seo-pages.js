import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { products } from '../src/Main_Section/productData.js'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDirectory = path.join(projectRoot, 'dist')
const indexPath = path.join(distDirectory, 'index.html')
const siteUrl = 'https://metalisdataweb.vercel.app'
const homeTitle = 'Premium Aluminium Kitchens & Wardrobes | METALIS'
const homeDescription = 'Discover premium aluminium modular kitchens, custom wardrobes, modern wall panels and luxury interior solutions by METALIS. Explore durable, elegant and made-to-measure designs.'

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character])
}

function renderPage(template, { title, description, url, body }) {
  let html = template
    .replaceAll(homeTitle.replace(/&/g, '&amp;'), escapeHtml(title))
    .replaceAll(homeDescription, escapeHtml(description))
    .replace(`href="${siteUrl}/"`, `href="${escapeHtml(url)}"`)
    .replace(`content="${siteUrl}/"`, `content="${escapeHtml(url)}"`)

  if (body) {
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>\s*/, '')
    html = html.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${body}</div>`)
  }

  return html
}

const template = await readFile(indexPath, 'utf8')
await writeFile(
  indexPath,
  renderPage(template, {
    title: homeTitle,
    description: homeDescription,
    url: `${siteUrl}/`,
  }),
)

for (const product of products) {
  const url = `${siteUrl}/products/${product.slug}`
  const html = renderPage(template, {
    title: `${product.seoTitle} | METALIS`,
    description: product.detailDescription,
    url,
    body: `<main><h1>${escapeHtml(product.name)} by Metalis</h1><h2>${escapeHtml(product.detailHeading)}</h2><p>${escapeHtml(product.detailDescription)}</p><h2>Designed for your space</h2><p>${escapeHtml(product.highlights.join('. '))}.</p><p><a href="/#products">View all Metalis aluminium interiors</a></p></main>`,
  })
  const productDirectory = path.join(distDirectory, 'products', product.slug)

  await mkdir(productDirectory, { recursive: true })
  await writeFile(path.join(productDirectory, 'index.html'), html)
}

const sitemapUrls = [
  `${siteUrl}/`,
  ...products.map((product) => `${siteUrl}/products/${product.slug}`),
]
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map((url) => `  <url><loc>${url}</loc></url>`),
  '</urlset>',
  '',
].join('\n')

await writeFile(path.join(distDirectory, 'sitemap.xml'), sitemap)
await writeFile(
  path.join(distDirectory, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
)

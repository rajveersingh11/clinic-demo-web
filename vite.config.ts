import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const DEFAULT_SITE_URL = 'https://dental.skyonitsolutions.com'

const STATIC_ROUTES = [
  '/',
  '/about',
  '/treatments',
  '/gallery',
  '/blog',
  '/contact',
  '/emergency-dentist',
  '/virtual-tour',
  '/privacy-policy',
  '/terms',
]

function extractSlugs(filePath: string): string[] {
  const source = fs.readFileSync(filePath, 'utf-8')
  const matches = source.matchAll(/slug:\s*'([^']+)'/g)
  return Array.from(new Set(Array.from(matches, (m) => m[1])))
}

function getAllRoutes(rootDir: string): string[] {
  const treatmentSlugs = extractSlugs(path.resolve(rootDir, 'src/data/treatments.ts'))
  const articleSlugs = extractSlugs(path.resolve(rootDir, 'src/data/clinicContent.ts'))

  return [
    ...STATIC_ROUTES,
    ...treatmentSlugs.map((slug) => `/treatments/${slug}`),
    ...articleSlugs.map((slug) => `/blog/${slug}`),
  ]
}

function seoFilesPlugin(): Plugin {
  let rootDir = process.cwd()
  let outDir = 'dist'

  return {
    name: 'seo-files',
    apply: 'build',
    configResolved(config) {
      rootDir = config.root
      outDir = config.build.outDir
    },
    generateBundle() {
      const siteUrl = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')
      const lastmod = new Date().toISOString().split('T')[0]
      const routes = getAllRoutes(rootDir)

      const urlEntries = routes
        .map((route) => {
          const loc = `${siteUrl}${route}`
          const priority = route === '/' ? '1.0' : route.startsWith('/treatments') || route.startsWith('/blog') ? '0.8' : '0.7'
          const changefreq = route === '/' || route === '/blog' ? 'weekly' : 'monthly'
          return [
            '  <url>',
            `    <loc>${loc}</loc>`,
            `    <lastmod>${lastmod}</lastmod>`,
            `    <changefreq>${changefreq}</changefreq>`,
            `    <priority>${priority}</priority>`,
            '  </url>',
          ].join('\n')
        })
        .join('\n')

      const sitemapXml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        urlEntries,
        '</urlset>',
        '',
      ].join('\n')

      const robotsTxt = [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${siteUrl}/sitemap.xml`,
        '',
      ].join('\n')

      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemapXml })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt })
    },
    closeBundle() {
      const distPath = path.resolve(rootDir, outDir)
      const indexHtmlPath = path.join(distPath, 'index.html')
      if (!fs.existsSync(indexHtmlPath)) return

      const indexHtml = fs.readFileSync(indexHtmlPath, 'utf-8')
      for (const route of getAllRoutes(rootDir)) {
        if (route === '/') continue
        const routeDir = path.join(distPath, route.replace(/^\/+/, ''))
        fs.mkdirSync(routeDir, { recursive: true })
        fs.writeFileSync(path.join(routeDir, 'index.html'), indexHtml, 'utf-8')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react(), seoFilesPlugin()],
})

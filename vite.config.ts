import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { publicUrl, site } from './src/config/site.ts'
export default defineConfig({
  base: new URL(publicUrl).pathname,
  plugins: [react(), tailwind(), {
    name: 'portfolio-metadata',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', publicUrl).replace('__PERSON__', JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Person', name: site.businessName,
        jobTitle: 'Independent web developer', url: publicUrl, sameAs: [site.github, site.linkedin].filter(Boolean),
      }))
    },
    generateBundle() {
      this.emitFile({type:'asset', fileName:'robots.txt', source:'User-agent: *\nAllow: /\nSitemap: ' + publicUrl + 'sitemap.xml\n'})
      this.emitFile({type:'asset', fileName:'sitemap.xml', source:'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + publicUrl + '</loc></url></urlset>'})
    },
  }],
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link-preview (Open Graph) tags need an absolute image URL.
// Set SITE_URL yourself, or let Vercel's production URL be used automatically.
const siteUrl = () => {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '')
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (process.env.VERCEL_URL) return 'https://' + process.env.VERCEL_URL
  return ''
}

const ogUrl = () => ({
  name: 'og-site-url',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl()),
})

export default defineConfig({ plugins: [react(), ogUrl()] })

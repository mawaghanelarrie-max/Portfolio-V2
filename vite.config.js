import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { pages } from './src/data/pages.js'

// GitHub Pages serves directory indexes when visitors open or refresh a deep link.
function pageEntryPoints() {
  return {
    name: 'github-pages-entry-points',
    enforce: 'post',
    generateBundle(_, bundle) {
      const entry = bundle['index.html']
      for (const { path } of pages.filter(page => page.path !== '/')) {
        this.emitFile({ type: 'asset', fileName: `${path.slice(1)}/index.html`, source: entry.source })
      }
      this.emitFile({ type: 'asset', fileName: '404.html', source: entry.source })
    },
  }
}

export default defineConfig({
  plugins: [vue(), pageEntryPoints()],
  base: '/Portfolio-V2/',
  define: {
    'import.meta.env.VITE_PORTFOLIO_REVISION': JSON.stringify(process.env.GITHUB_SHA?.slice(0, 12) || ''),
  },
})

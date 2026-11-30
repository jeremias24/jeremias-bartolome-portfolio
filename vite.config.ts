import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Static site, served from the domain root (same as the old vue.config.js
// publicPath: '/'). For a GitHub Pages project URL, set base: '/<repo>/'.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
  // Vendor code in its own long-cached chunks: editing content (profile.ts)
  // then only invalidates the small app chunk, not React or Base UI.
  // Motion is deliberately NOT grouped: a group would pull the lazily
  // loaded feature bundle (src/motion/features.ts) back into an eager chunk.
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 30,
            },
            {
              name: 'ui',
              test: /node_modules[\\/](@base-ui|@phosphor-icons|@floating-ui|tabbable)/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
  server: {
    host: true,
    port: 3000,
  },
})

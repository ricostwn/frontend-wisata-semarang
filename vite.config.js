import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Sesuai modul
import { VitePWA } from 'vite-plugin-pwa' // Import PWA

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Plugin Tailwind
    VitePWA({      // Konfigurasi PWA Dasar
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
      manifest: {
        name: 'Wisata Semarang App',
        short_name: 'Wisata Semarang',
        description: 'Aplikasi PWA Wisata Semarang',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'pwa-192x192.png', // Nanti kita siapkan icon ini
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
})
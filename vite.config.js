import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
<<<<<<< HEAD
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8053/api', // PHP devserver
        changeOrigin: true,
      },
=======
  plugins: [
    vue(),
    VitePWA({
      devOptions: {
        enabled: true,
      },
      includeAssets: ['**/*'],
      manifest: {
        name: 'AxNews, a news aggregator for news from Åland',
        short_name: 'AxNews',
        description:
          'AxNews is a news aggregator for news from Åland. It stores news for offline reading and uses push notices for notifying the user of new news items',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        orientation: 'portrait',
        id: '',
        lang: 'SV',
        dir: 'auto',
        icons: [
          {
            src: 'icons/icon-72x72.png',
            sizes: '72x72',
            type: 'image/png',
          },
          {
            src: 'icons/icon-96x96.png',
            sizes: '96x96',
            type: 'image/png',
          },
          {
            src: 'icons/icon-128x128.png',
            sizes: '128x128',
            type: 'image/png',
          },
          {
            src: 'icons/icon-144x144.png',
            sizes: '144x144',
            type: 'image/png',
          },
          {
            src: 'icons/icon-152x152.png',
            sizes: '152x152',
            type: 'image/png',
          },
          {
            src: 'icons/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icons/icon-384x384.png',
            sizes: '384x384',
            type: 'image/png',
          },
          {
            src: 'icons/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
        categories: ['news'],
        protocol_handlers: [],
        related_applications: [],
        display_override: [],
        share_target: null,
        launch_handler: null,
        shortcuts: [],
        iarc_rating_id: '',
        background_color: '#00a3ff',
        theme_color: '#ff9191',
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png}'],
      },
    }),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
>>>>>>> 5709006 (Appen fungerar offline)
    },
  },
})

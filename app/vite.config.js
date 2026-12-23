import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Quando sair uma versão nova, o app instalado se atualiza sozinho.
      registerType: 'autoUpdate',
      includeAssets: ['icone.svg', 'icone-180.png'],
      manifest: {
        name: 'SéSamo',
        short_name: 'SéSamo',
        description: 'Controle do portão de casa pelo celular',
        lang: 'pt-BR',
        display: 'standalone',
        start_url: '/',
        theme_color: '#e4e8ed',
        background_color: '#e4e8ed',
        icons: [
          { src: '/icone-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icone-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: '/icone-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
})

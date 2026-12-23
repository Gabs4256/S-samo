import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ mode }) => {
  // Lê o IP da placa do arquivo .env, que não vai para o GitHub.
  const { PLACA_IP } = loadEnv(mode, import.meta.dirname, '')

  return {
    server: {
      // O app chama /api/... e o Vite repassa para a placa na rede de casa.
      // Vale para o `npm run dev` e o `npm run preview`, não para o site publicado.
      proxy: PLACA_IP
        ? {
            '/api': {
              target: `http://${PLACA_IP}`,
              changeOrigin: true,
              rewrite: (caminho) => caminho.replace(/^\/api/, ''),
            },
          }
        : undefined,
    },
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
  }
})

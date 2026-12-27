import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Runs the API inside the dev server, so `npm run dev` starts both on one address. */
function api(): Plugin {
  return {
    name: 'shellter-api',
    async configureServer(server) {
      const { app, sandboxHeaders } = await import('./server/app.ts')
      server.middlewares.use('/sandbox', sandboxHeaders)
      server.middlewares.use((request, response, next) => {
        if (request.url?.startsWith('/api/')) app(request, response)
        else next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), api()],
})

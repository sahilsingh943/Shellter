import { resolve } from 'node:path'
import express from 'express'
import { app } from './app.ts'

/** Production server: the API plus the built site. `npm run dev` runs the API inside Vite instead. */
const port = Number(process.env.PORT ?? 3000)

app.use(express.static('dist'))
// Pages are routed in the browser, so a direct visit to any of them gets index.html.
app.get('/{*path}', (_request, response) => { response.sendFile(resolve('dist/index.html')) })

app.listen(port, (error) => {
  if (error) throw error
  console.log(`Shellter is running at http://localhost:${port}`)
})

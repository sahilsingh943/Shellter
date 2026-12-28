import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// Vite comes from Shellter's own node_modules, two folders up.
export default defineConfig({
	base: './',
	plugins: [svelte()],
	publicDir: false,
	resolve: {
		alias: {
			'🍎': new URL('./src/', import.meta.url).pathname,
		},
	},
	build: {
		// The pictures already live there, so the folder must not be emptied.
		outDir: '../../public/sandbox/macos',
		emptyOutDir: false,
		rolldownOptions: {
			output: {
				codeSplitting: false,
				entryFileNames: 'app.js',
				assetFileNames: '[name][extname]',
			},
		},
	},
})

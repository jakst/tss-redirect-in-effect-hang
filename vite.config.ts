import { tanstackStart } from "@tanstack/solid-start/plugin/vite"
import { defineConfig } from "vite"
import solidPlugin from "vite-plugin-solid"

export default defineConfig({
	base: "/app",
	plugins: [tanstackStart(), solidPlugin({ ssr: true })],
})

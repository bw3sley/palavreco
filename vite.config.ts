import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
	resolve: { alias: { "@": `${import.meta.dirname}/src` } },
	// exposed on the local network so the game can be tried on a phone
	server: { host: true },
	preview: { host: true },
	plugins: [
		tailwindcss(),
		react(),
		VitePWA({
			registerType: "prompt",
			workbox: {
				globPatterns: ["**/*.{js,css,html,svg,png,woff2}"],
				// only used by link previews
				globIgnores: ["share.png"],
			},
			manifest: {
				name: "Palavreco",
				short_name: "Palavreco",
				description: "Uma pessoa tem a palavra diferente. Nem ela sabe.",
				lang: "pt-BR",
				start_url: "/",
				display: "standalone",
				background_color: "#FFFFFF",
				theme_color: "#FFFFFF",
				icons: [
					{ src: "/icon-192.png", sizes: "192x192", type: "image/png" },
					{ src: "/icon-512.png", sizes: "512x512", type: "image/png" },
					{
						src: "/icon-maskable-512.png",
						sizes: "512x512",
						type: "image/png",
						purpose: "maskable",
					},
				],
			},
		}),
	],
});

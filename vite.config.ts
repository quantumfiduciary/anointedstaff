import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

/** Tauri serves the packaged page over a custom protocol with no CORS headers. */
function stripPackagedCrossorigin(): Plugin {
  return {
    name: "strip-packaged-crossorigin",
    enforce: "post",
    transformIndexHtml(html) {
      return html.replace(/\s+crossorigin(?:="[^"]*")?/g, "")
    },
  }
}

export default defineConfig(({ command }) => {
  const tauriPlatform = process.env.TAURI_ENV_PLATFORM
  const webkitBuild = command === "build" && tauriPlatform !== "windows"

  return {
    // Packaged Tauri pages are not served from an HTTP site root.
    base: command === "build" ? "./" : "/",
    plugins: [react(), tailwindcss(), stripPackagedCrossorigin()],
    build: {
      target: webkitBuild ? "safari13" : undefined,
    },
    server: {
      proxy: {
        "/searxng": {
          target: "http://127.0.0.1:8080",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/searxng/, ""),
        },
      },
    },
  }
})

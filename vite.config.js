import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import vueDevTools from "vite-plugin-vue-devtools";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueJsx(), vueDevTools(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          users: [
            './src/components/User.vue',
            './src/components/UserHeader.vue',
            './src/components/UserProfile.vue',
            './src/components/UserOrder.vue',
            './src/components/UserWishlist.vue',
            './src/components/UserOrderFooter.vue',
            './src/components/UserWishlistFooter.vue',
          ]
        }
      }
    }
  }
});

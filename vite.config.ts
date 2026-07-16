import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { defineConfig } from 'vite';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

export default defineConfig(({ mode, command }) => {
  console.log('🚀 ~ file: vite.config.ts:7 ~ defineConfig ~ mode:', mode);
  console.log('🚀 ~ file: vite.config.ts:7 ~ defineConfig ~ command:', command);
  const boo = mode === 'development';
  const alias = {
    '@': resolve(__dirname, './src')
  };
  return {
    plugins: [react(), nodePolyfills()],
    resolve: {
      alias
    },
    css: {
      devSourcemap: boo
    },
    server: {
      host: '0.0.0.0',
      port: 5300,
      open: true,
      proxy: {
        '/api': {
          target: 'https://api.1inch.dev/swap/v6.0',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    },
    esbuild: {
      drop: !boo ? ['console', 'debugger'] : []
    },
    optimizeDeps: {
      include: ['@mui/material/Unstable_Grid2']
    },
    build: {
      // don't minify for debug builds
      minify: !boo ? 'esbuild' : false,
      // produce sourcemaps for debug builds
      sourcemap: boo,
      assetsDir: 'static',
      chunkSizeWarningLimit: 2100,
      esbuild: {
        drop: ['console', 'debugger']
      },
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              return id.toString().split('node_modules/')[1].split('/')[0].toString();
            }
          },
          chunkFileNames: (chunkInfo) => {
            const facadeModuleId = chunkInfo.facadeModuleId ? chunkInfo.facadeModuleId.split('/') : [];
            const fileName = facadeModuleId[facadeModuleId.length - 2] || '[name]';
            return `static/js/${fileName}/[name].[hash].js`;
          },
          entryFileNames: (chunkInfo) => {
            const facadeModuleId = chunkInfo.facadeModuleId ? chunkInfo.facadeModuleId.split('/') : [];
            const fileName = facadeModuleId[facadeModuleId.length - 2] || '[name]';
            return `static/js/${fileName}/[name].[hash].js`;
          }
        }
      }
    }
  };
});

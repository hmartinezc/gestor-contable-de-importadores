import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import preact from '@preact/preset-vite';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    
    // Configuración base común
    const baseConfig = {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
          // Alias para compatibilidad con librerías que usan react
          'react': 'preact/compat',
          'react-dom': 'preact/compat',
          'react/jsx-runtime': 'preact/jsx-runtime'
        }
      },
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
    };

    // Modo WIDGET: genera un único archivo JS encapsulado
    if (mode === 'widget') {
      return {
        ...baseConfig,
        plugins: [
          preact(),
          cssInjectedByJsPlugin({
            // Inyectar CSS en el Shadow DOM
            injectCodeFunction: function(cssCode: string) {
              // El CSS se inyectará manualmente en el Shadow DOM
              (window as any).__WIDGET_CSS__ = cssCode;
            }
          })
        ],
        build: {
          lib: {
            entry: path.resolve(__dirname, 'src/widget-entry.tsx'),
            name: 'ImporterAccountingWidget',
            fileName: () => 'importer-accounting-widget.js',
            formats: ['iife'] // Immediately Invoked Function Expression
          },
          rollupOptions: {
            output: {
              // Todo en un solo archivo
              inlineDynamicImports: true,
              // No generar chunks separados
              manualChunks: undefined,
            }
          },
          // Minimizar para producción
          minify: 'terser',
          terserOptions: {
            compress: {
              drop_console: true,
            }
          },
          // Salida en carpeta dist
          outDir: 'dist',
          // Limpiar antes de build
          emptyOutDir: true,
        }
      };
    }

    // Modo desarrollo normal
    return {
      ...baseConfig,
      plugins: [preact()],
    };
});

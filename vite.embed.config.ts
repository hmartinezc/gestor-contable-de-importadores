/**
 * Vite Configuration for Embeddable Widget (IIFE Build)
 * 
 * Genera un único archivo JS embebible:
 * - Formato IIFE (Immediately Invoked Function Expression)
 * - CSS inline en el bundle
 * - Sin dependencias externas
 * - Compatible con cualquier sitio host (Razor, PHP, static HTML, etc.)
 * 
 * USO:
 * npm run build:embed
 * 
 * OUTPUT:
 * dist-embed/importer-accounting-widget.js
 */

import path from 'path';
import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';

export default defineConfig({
  plugins: [
    preact()
  ],
  
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
      // Alias para compatibilidad con librerías que usan React
      'react': 'preact/compat',
      'react-dom': 'preact/compat',
      'react/jsx-runtime': 'preact/jsx-runtime'
    }
  },
  
  // Reemplazos para runtime browser
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    'process.env': JSON.stringify({})
  },
  
  build: {
    // Configuración de librería
    lib: {
      entry: path.resolve(__dirname, 'src/webcomponent.tsx'),
      name: 'ImporterAccountingWidgetBundle',
      fileName: () => 'importer-accounting-widget.js',
      formats: ['iife']
    },
    
    // Directorio de salida
    outDir: 'dist-embed',
    
    // Limpiar antes de build
    emptyOutDir: true,
    
    // Opciones de Rollup
    rollupOptions: {
      output: {
        // Todo en un solo archivo
        inlineDynamicImports: true,
        // No generar chunks separados
        manualChunks: undefined,
        // Asegurar que el CSS se incluya inline
        assetFileNames: (assetInfo) => {
          // No generar archivos CSS separados
          return assetInfo.name || 'asset';
        }
      }
    },
    
    // No separar CSS en archivo aparte
    cssCodeSplit: false,
    
    // NO minificar para debug - lo puedes activar después
    minify: false,
    
    // Target moderno pero compatible
    target: 'es2015',
    
    // Generar sourcemaps para debugging (opcional)
    sourcemap: false
  },
  
  // Configuración de CSS
  css: {
    // Procesar CSS como módulos si es necesario
    modules: {
      localsConvention: 'camelCase'
    }
  }
});

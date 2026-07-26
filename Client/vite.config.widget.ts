import { defineConfig } from 'vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  build: {
    // Output to dist-widget directory to avoid conflicts
    outDir: 'dist-widget',
    emptyOutDir: true,
    lib: {
      entry: path.resolve(__dirname, 'src/widget/embed.tsx'),
      name: 'TestimonialWidget',
      formats: ['iife'], // Immediately Invoked Function Expression for direct browser usage
      fileName: () => 'widget.js',
    },
    rollupOptions: {
      // No external dependencies - bundle everything
      output: {
        // Single file output
        inlineDynamicImports: true,
        // Remove hashing for consistent filename
        entryFileNames: 'widget.js',
        assetFileNames: 'widget.[ext]',
      },
    },
    // Minify for production
    minify: 'esbuild',
    // Source maps for debugging
    sourcemap: true,
  },
  // No plugins needed for vanilla JS/TS widget
  plugins: [],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})

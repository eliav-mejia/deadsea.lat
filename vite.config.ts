import { defineConfig } from 'vite';

// Vite solo se usa para `npm run dev` y Vitest. El sitio NO necesita build para verse:
// las páginas usan rutas relativas y js/deadsea.js (generado con esbuild, `npm run build`).
// No hay carpeta public/: lo que ve el navegador está en la raíz (images/, js/, _headers…).
export default defineConfig({ publicDir: false });

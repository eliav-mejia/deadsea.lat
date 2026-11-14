# deadsea.lat · DEADSEA · Turismo e Innovación

Sitio de conceptos de DEADSEA, construido sobre la **Variante B · Portafolio editorial** (TypeScript + Vite + Worker) de
`builds/desarrollo/_plataforma/variantes/`. **Estado: 1.1.0 · publicado en GitHub (eliav-mejia/deadsea.lat), dominio deadsea.lat.** Se abre con doble clic o desde cualquier servidor, sin build.

- Presenta conceptos innovadores: **Individuel**, **MA Lumière**, **Watergen** y una tarjeta «Tu concepto» (próximos).
- Presencia: **Tijuana, Guadalajara, Ciudad de México y Cancún** (mapa abstracto con posiciones lat/long reales).
- Idiomas: **español (México) por defecto** con bandera de México; **inglés** con bandera de Suiza. Textos en `src/i18n.ts`
  (el HTML ya trae el español; la elección se recuerda en `localStorage`, con try/catch).

## Estructura

| Ruta | Qué es |
|---|---|
| `index.html`, `terminos.html` | Páginas (entradas de Vite) |
| `src/styles/tokens.css` → `layout.css` → `deadsea.css` | CSS en tres capas: tokens · estructura · marca |
| `src/i18n.ts`, `src/main.ts` | Diccionario ES/EN, cambio de idioma, menú móvil, aparición (fuente TypeScript) |
| `js/deadsea.js` | **Generado** desde `src/main.ts` con `npm run build` (esbuild, IIFE). Es lo que carga la página; no editar a mano |
| `tools/verificar-rutas.mjs` | Guardián: sin rutas `/…`, archivos presentes, sin `.ts` en `<script>` (corre en `npm test`) |
| `src/marcas.ts` | Registro de conceptos (para páginas propias futuras en `marcas/<id>/`) |
| `images/marca/` | Logo: `deadsea-logo.png` (copia del original), `-transparente`, `-blanco`, `deadsea-d.png`, `deadsea-d-blanco.png` |
| `medios-fuente/` | Original sin tocar (Screenshot 2026-11-13 130322). No se publica |
| `workers/imagenes/` | Worker anti-hotlinking para `deadsea.lat/images/*` |
| `_headers`, `robots.txt`, `CNAME`, `sitemap.xml`, `.well-known/` | En la raíz (no hay `public/`) |

Paleta: marino del logo `#25265d`, abismo `#12133a`, laguna `#2ec4c6`, espuma `#7ff0e2`, sal `#f3f8fa`.
Tipos: Unbounded (títulos) + Plus Jakarta Sans (texto).

```bash
# Ver: doble clic en index.html, o  py -m http.server 8130  desde esta carpeta (o desde sites/ → /deadsea.lat/)
npm install --legacy-peer-deps
npm run build      # tsc + esbuild → js/deadsea.js (tras editar src/*.ts)
npm test           # Vitest + tools/verificar-rutas.mjs
npm run dev        # Vite, opcional
```

**Reglas de rutas:** nunca `/` al inicio de `src`/`href` locales; nunca `<script src="*.ts">`. Ver
`_interno/incidencias/2026-11-13_index-sin-estilos.md`. Cloudflare Pages: sin comando de build, directorio de salida = raíz.

Nota: con npm 10.8 `npm install` puede fallar con «Cannot read properties of null (reading 'edgesOut')» (peers de vitest 4);
usar `npm install --legacy-peer-deps`. Mejor instalar fuera de OneDrive.

## Pendientes `[verificar]`

- Correo `hola@deadsea.lat` (placeholder).
- Watergen es una marca de terceros: confirmar relación/permiso antes de publicar su nombre.
- El logo dice «INOVACIÓN» (una n); el sitio escribe «Innovación».
- Sin enlaces a otros sitios de la red (aislamiento).

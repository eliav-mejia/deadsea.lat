#!/usr/bin/env node
// Verifica que cada página se pueda abrir con doble clic, desde cualquier servidor y bajo una subruta:
//  1) ninguna ruta local empieza por «/» (en file:// apunta a la raíz del disco; en una subruta, a la raíz del dominio);
//  2) cada archivo local referenciado existe;
//  3) ningún <script> apunta a .ts/.tsx/.jsx (el navegador no los ejecuta sin build).
// Uso: node tools/verificar-rutas.mjs [archivo.html …]   (por defecto: todos los .html de la raíz)
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const paginas = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync('.').filter((f) => f.endsWith('.html'));
const errores = [];

for (const pagina of paginas) {
  const html = readFileSync(pagina, 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  for (const [, attr, url] of html.matchAll(/\b(src|href)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|#|data:|\/\/)/.test(url)) continue;
    if (url.startsWith('/')) { errores.push(`${pagina}: ${attr}="${url}" es absoluta desde la raíz → usar "${url.slice(1) || 'index.html'}"`); continue; }
    const ruta = join(dirname(pagina), url.split(/[?#]/)[0]);
    if (!existsSync(ruta)) errores.push(`${pagina}: ${attr}="${url}" no existe (${ruta})`);
  }
  for (const [, url] of html.matchAll(/<script[^>]*\bsrc="([^"]+\.(?:ts|tsx|jsx))"/g)) {
    errores.push(`${pagina}: <script src="${url}"> es código fuente; el navegador necesita el .js compilado`);
  }
}

if (errores.length) { console.error('✗ Rutas con problemas:\n  ' + errores.join('\n  ')); process.exit(1); }
console.log(`✓ ${paginas.length} página(s): rutas relativas, archivos presentes, sin .ts en <script>.`);

// Corta si la muestra usa una clase que ya no existe: así un cambio en Mi Encuentro no rompe a las otras apps en silencio.
import { readFileSync } from 'node:fs';
const lee = f => readFileSync(new URL(f, import.meta.url), 'utf8');
const css = lee('encuentro.css') + lee('complementos.css');
const hay = new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m => m[1]));
const usa = new Set([...lee('muestra.html').matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/)));
const faltan = [...usa].filter(c => !hay.has(c));
if (faltan.length) { console.error('Clases de la muestra sin estilo: ' + faltan.join(', ')); process.exit(1); }
console.log(`todo bien: ${usa.size} clases`);

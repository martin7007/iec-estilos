// Saca de los estilos de Mi Encuentro solo lo compartido (colores, letra y componentes), sin nada de sus pantallas.
// Uso: node extraer.mjs <estilos.css de Mi Encuentro> <salida>
// Una regla pasa solo si TODAS sus clases están en CLASES: lo que se agregue a Mi Encuentro no sale de ahí sin sumarlo acá.
import { readFileSync, writeFileSync, realpathSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const CLASES = new Set(`top top-fija top-titulo marca marca-n apd ap-abj ic ic-t arriba nb cuerpo pie
btn sec chico salir peligro lleno seguro bien hbtn mini p enlace link
card lbl grp kv chip warn ok bad con-ic chip-f fila sub nota campo mal hkpis kpi up dn sw dos
aviso aviso-tipo seg on pe-tabs gcs-tabla n av-mini sk sk-fila lento splash
secciones sec-ic sec-n sec-marca sec-esp sec-yo sec-g sec-x sec-lista sec-gi sec-gt sec-gch sec-quien sec-av sec-l sec-menu
capa panel velo sube centro panel-cab panel-cuerpo panel-sub panel-pie hj-asa con-nav con-panel`.split(/\s+/));
const SUELTOS = new Set([':root', '*', 'html', 'body', 'a', 'a:not([class]):hover', 'input', 'select', 'textarea', '[hidden]', '#app',
  'a:focus-visible', 'input:focus-visible', 'select:focus-visible', 'summary:focus-visible', 'input::placeholder', 'textarea::placeholder',
  ':root[data-tema=oscuro]', ':root:not([data-tema=claro])']);

// Parte por un separador, sin cortar adentro de paréntesis, corchetes ni comillas (los íconos van como data:…;…).
export function partir(t, sep) {
  const r = []; let n = 0, q = '', a = '';
  for (const c of t) {
    if (q) { if (c === q) q = ''; } else if (c === '"' || c === "'") q = c;
    else if ('(['.includes(c)) n++; else if (')]'.includes(c)) n--;
    if (c === sep && !n && !q) { r.push(a); a = ''; } else a += c;
  }
  return [...r, a].map(x => x.trim()).filter(Boolean);
}
function leer(css) {
  const r = []; let i = 0;
  while (i < css.length) {
    let q = '', j = i;
    for (; j < css.length; j++) { const c = css[j]; if (q) { if (c === q) q = ''; } else if (c === '"' || c === "'") q = c; else if (c === '{' || c === ';') break; }
    const cab = css.slice(i, j).trim().replace(/\s+/g, ' ');
    if (j >= css.length) break;
    if (css[j] === ';') { i = j + 1; continue; }
    let n = 1, k = j + 1; q = '';
    for (; n && k < css.length; k++) { const c = css[k]; if (q) { if (c === q) q = ''; } else if (c === '"' || c === "'") q = c; else if (c === '{') n++; else if (c === '}') n--; }
    if (n) throw new Error('Llave sin cerrar en: ' + cab.slice(0, 80));
    r.push([cab, css.slice(j + 1, k - 1).trim()]); i = k;
  }
  return r;
}
const pasa = s => {
  if (/\[href/.test(s) || /#(?!app\b)[\w-]/.test(s.replace(/\[[^\]]*\]/g, '')) || /\[data-(?!tema)/.test(s)) return false;
  const cl = [...s.replace(/\[[^\]]*\]/g, '').matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m => m[1]);
  return cl.length ? cl.every(c => CLASES.has(c)) && cl.some(c => c !== 'on') : SUELTOS.has(s);
};
export function extraer(css) {
  const anim = new Map(), usadas = new Set();
  const reglas = (t, sangria) => leer(t).flatMap(([cab, cuerpo]) => {
    if (cab.startsWith('@keyframes')) { anim.set(cab.split(' ')[1], `${cab}{${cuerpo}}`); return []; }
    if (/^@(media|supports)/.test(cab)) {
      if (/print/.test(cab)) return [];
      const d = reglas(cuerpo, sangria + '  ');
      return d.length ? [`${sangria}${cab}{\n${d.join('\n')}\n${sangria}}`] : [];
    }
    if (cab.startsWith('@')) return [];
    const sel = partir(cab, ',').filter(pasa);
    const dec = partir(cuerpo, ';').filter(d => !/^(-webkit-)?(user-select|touch-callout)|^-webkit-touch-callout/.test(d));
    if (!sel.length || !dec.length) return [];
    for (const d of dec) if (/^animation/.test(d)) for (const w of d.split(/[\s:,]+/)) usadas.add(w);
    return [`${sangria}${sel.join(',')}{${dec.join(';')}}`];
  });
  const r = reglas(css.replace(/\/\*[\s\S]*?\*\//g, ''), '');
  let t = [...r, ...[...anim].filter(([n]) => usadas.has(n)).map(([, x]) => x)].join('\n') + '\n';
  // Los colores que ningún componente compartido usa (edades, roles, asistencia…) son de Mi Encuentro: no viajan.
  for (let antes = ''; antes !== t;) {
    antes = t;
    const uso = new Set([...t.matchAll(/var\((--[\w-]+)/g)].map(m => m[1]));
    t = t.replace(/([{;])(--[\w-]+):[^;}]*(?=[;}])/g, (x, c, v) => uso.has(v) ? x : c).replace(/;{2,}/g, ';').replace(/\{;/g, '{').replace(/;\}/g, '}');
    t = t.replace(/^ *[^{}\n]+\{\}\n/gm, '').replace(/^ *@media[^{]*\{\n *\}\n/gm, '');
  }
  return t;
}
if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const [, , de, a] = process.argv;
  const css = extraer(readFileSync(de, 'utf8'));
  const def = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]));
  const faltan = [...new Set([...css.matchAll(/var\((--[\w-]+)\)/g)].map(m => m[1]))].filter(v => !def.has(v));
  if (faltan.length) { console.error('Colores usados y no definidos: ' + faltan.join(', ')); process.exit(1); }
  writeFileSync(a, '/* Estilos de Mi Encuentro. Se genera solo: no editar a mano. */\n' + css);
  console.log(`${css.split('\n').length} renglones, ${Math.round(css.length / 1024)} KB`);
}
